package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.dto.WeekReportDto;
import com.mengyunzhi.weekReport.entity.*;
import com.mengyunzhi.weekReport.repository.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.util.Assert;

import javax.persistence.EntityNotFoundException;
import java.util.*;
import java.util.stream.Collectors;


@Service
public class WeekReportServiceImpl implements WeekReportService {
    private final UserRepository userRepository;
    private final WeekReportRepository weekReportRepository;
    private final ContextRepository contextRepository;
    private final RandomSelectionRepository randomSelectionRepository;

    private final RankRepository rankRepository;

    public WeekReportServiceImpl(UserRepository userRepository, WeekReportRepository weekReportRepository, ContextRepository contextRepository, RandomSelectionRepository randomSelectionRepository, RankRepository rankRepository) {
        this.userRepository = userRepository;
        this.weekReportRepository = weekReportRepository;
        this.contextRepository = contextRepository;
        this.randomSelectionRepository = randomSelectionRepository;

        this.rankRepository = rankRepository;
    }

    @Override
    public Page<WeekReport> getAll(String name, Pageable pageable) {
        return this.weekReportRepository.getAll(name, pageable);
    }

    @Override
    public WeekReport save(WeekReportDto.SaveRequest request) {
        Assert.notNull(request.getReportTime(), "reportTime不能为空");
        WeekReport weekReport = new WeekReport();
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        weekReport.setCreateUser(user);
        weekReport.setReportTime(request.getReportTime());

        /***
         * 1，有多少用户，创建多少内容数据
         * 2，拿到上一次汇报的数据（本周计划），赋值给本次汇报的数据（上周计划）
         */
        List<User> users = this.getUsers();
        List<Context> contexts = new ArrayList<Context>();

        for (User user1 : users) {
            Context context = new Context();
            context.setUser(user1);
            context.setLastStudyPlan(null);
            context.setNextStudyPlan(null);
            context.setFinishStatus(null);
            context.setRandom(false);
            context.setAttend(true);
            context.setRank(0);
            context.setScore(0L);
            contexts.add(context);
        }
        contexts = this.setLastStudyPlan(contexts);
        this.contextRepository.saveAll(contexts);
        weekReport.setContents(contexts);

        return this.weekReportRepository.save(weekReport);
    }

    /**
     * 设置上次汇报的本周计划
     */
    private List<Context> setLastStudyPlan(List<Context> contexts) {
        WeekReport topByOrderByIdDesc = this.weekReportRepository.findTopByOrderByIdDesc();
        if (topByOrderByIdDesc != null) {
            List<Context> lastContexts = topByOrderByIdDesc.getContents();
            lastContexts.forEach(lastContext ->
                    contexts.stream()
                            .filter(context -> context.getUser().getId().equals(lastContext.getUser().getId()))
                            .findFirst()
                            .ifPresent(context -> context.setLastStudyPlan(lastContext.getNextStudyPlan()))
            );
        }
        return contexts;
    }

    /**
     * 请求制定周汇报的内容
     *
     * @param id 周汇报的id
     * @return
     */
    @Override
    public List<Context> getWeekReportContextsById(Long id) {
        return this.weekReportRepository.findById(id).orElseThrow(EntityNotFoundException::new).getContents();
    }

    @Override
    public List<Context> updateContext(Long id, List<Long> contextUserIds) {
        List<Context> contexts = this.getWeekReportContextsById(id);
        List<User> users = new ArrayList<User>();

        for (Context context : contexts) {
            for (Long contextUserId : contextUserIds) {
                if (context.getUser().getId().equals(contextUserId)) {
                    context.setRandom(true);
                    this.contextRepository.save(context);
                    User user = this.userRepository.findById(contextUserId).orElseThrow(EntityNotFoundException::new);
                    users.add(user);
                }
            }
        }

        this.saveRandomSelection(users);
        return contexts;
    }

    /**
     * 保存选中的用户
     *
     * @param users 选人的用户列表
     */
    public void saveRandomSelection(List<User> users) {
        RandomSelection randomSelection = new RandomSelection();
        randomSelection.setUsers(users);
        this.randomSelectionRepository.save(randomSelection);
    }

    @Override
    public WeekReport update(Long id, WeekReportDto.UpdateRequest updateRequest) {
        Assert.notNull(updateRequest.getReportTime(), "reportTime不能为空");

        WeekReport weekReport = this.getById(id);
        weekReport.setReportTime(updateRequest.getReportTime());
        return this.weekReportRepository.save(weekReport);
    }

    @Override
    public WeekReport getById(Long id) {
        return this.weekReportRepository.findById(id).orElseThrow(EntityNotFoundException::new);
    }

    @Override
    public void delete(Long id) {
        this.weekReportRepository.deleteById(id);
    }

    @Override
    public List<User> getContextUsers(Long id) {
        List<Context> contexts = this.getWeekReportContextsById(id);

        return contexts.stream()
                .filter(Context::getRandom) // Assuming there is a method isRandom in the Context class
                .map(Context::getUser)
                .collect(Collectors.toList());
    }

    @Override
    public void updateVote(Long id, List<Long> voteUserIds) {
        WeekReport weekReport = this.getById(id);
        List<Context> contexts = this.getWeekReportContextsById(id);

        for (int i = 0; i < voteUserIds.size(); i++) {
            for (Context contest : contexts) {
                if (contest.getUser().getId().equals(voteUserIds.get(i))) {
                    contest.setScore((long) (i + 1));
                }
            }
        }
        weekReport.setContents(contexts);
        this.weekReportRepository.save(weekReport);
    }

    @Override
    public void createRanking(Long id) {
        WeekReport weekReport = this.getById(id);
        List<Context> contexts = new ArrayList<>();
        contexts = weekReport.getContents();

        // 过滤出score不为零的Context并按score从低到高排序
        List<Context> nonZeroScoreContexts = contexts.stream()
                .filter(context -> context.getScore() != null && context.getScore() != 0)
                .sorted(Comparator.comparingLong(Context::getScore))
                .collect(Collectors.toList());

        int maxHigh = nonZeroScoreContexts.size();
        // 给非零分的Context设置rank
        for (int i = 0; i < nonZeroScoreContexts.size(); i++) {
            nonZeroScoreContexts.get(i).setRank(i + 1);
        }

        // 处理相同分数的情况，确保相同分数的Context排名相同
        Map<Long, List<Context>> scoreGroups = contexts.stream()
                .collect(Collectors.groupingBy(Context::getScore));

        scoreGroups.values().forEach(group -> {
            if (group.size() > 1) {
                int rank = group.get(0).getRank().intValue(); // 取第一个元素的rank作为相同分数的排名
                for (Context context : group) {
                    context.setRank(rank);
                }
            }
        });

        // 找到最大的rank
        maxHigh = contexts.stream()
                .mapToInt(context -> context.getRank().intValue())
                .max()
                .orElse(0);


        // 如果random为true且score为0，直接排到最后一名
        List<Context> zeroScoreRandomTrueContexts = contexts.stream()
                .filter(context -> context.getRandom() != null && context.getRandom() && context.getScore() == 0)
                .collect(Collectors.toList());

        // 如果random为false且score为0，排到倒数第二名
        List<Context> zeroScoreRandomFalseContexts = contexts.stream()
                .filter(context -> context.getRandom() != null && !context.getRandom() && context.getScore() == 0)
                .collect(Collectors.toList());


        // 给random为true且score为0的Context设置rank为最后一名
        int lastRank = maxHigh + 2;
        for (Context context : zeroScoreRandomTrueContexts) {
            context.setRank(lastRank);
        }

        // 给random为false且score为0的Context设置rank为倒数第二名
        int lastButOneRank = maxHigh + 1;
        for (Context context : zeroScoreRandomFalseContexts) {
            context.setRank(lastButOneRank);
        }

        weekReport.setContents(contexts);
        this.weekReportRepository.save(weekReport);

        this.overallRank(id);

    }

    //总排名
    void overallRank(Long id) {
        WeekReport weekReport = this.getById(id);
        List<Context> contexts = weekReport.getContents();
        Rank rank = new Rank();
        List<Detail> detail = new ArrayList<Detail>();

        List<Rank> allRanks = this.rankRepository.findAll();

        if (allRanks.size() > 0) {

            if (allRanks.size() <= 3) {
                for (int i = allRanks.size()-1; i >= 0 ; i++) {
                    for (Rank rank1: allRanks) {
                        for (Detail detail1: rank1.getDetail()) {

                        }
                    }
                }
            } else {
                for (int i = allRanks.size(); i >= allRanks.size() -3 ; i++) {

                }
            }

            // 这里可以使用上一个报告的数据
        } else {
            // 没有上一个报告的情况处理
            System.out.println("没有上一个数据"+ allRanks.size());
        }

    }

    /**
     * 得到用户
     */
    public List<User> getUsers() {
        return this.userRepository.findAllNotEqualRoleAdmin();
    }
}
