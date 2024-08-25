package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.dto.VoteDto;
import com.mengyunzhi.weekReport.dto.WeekReportDto;
import com.mengyunzhi.weekReport.entity.*;
import com.mengyunzhi.weekReport.model.WeekReportModel;
import com.mengyunzhi.weekReport.repository.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.util.Assert;

import javax.persistence.EntityNotFoundException;
import java.util.*;
import java.util.stream.Collectors;
import java.util.Collections;
import java.util.Comparator;

@Service
public class WeekReportServiceImpl implements WeekReportService {
    private final UserRepository userRepository;
    private final WeekReportRepository weekReportRepository;
    private final ContextRepository contextRepository;
    private final RandomSelectionRepository randomSelectionRepository;
    private final RankRepository rankRepository;
    private final DetailRepository detailRepository;
    private final VoteRepository voteRepository;

    public WeekReportServiceImpl(UserRepository userRepository,
                                 DetailRepository detailRepository,
                                 WeekReportRepository weekReportRepository,
                                 ContextRepository contextRepository,
                                 RandomSelectionRepository randomSelectionRepository,
                                 RankRepository rankRepository,
                                 VoteRepository voteRepository) {
        this.userRepository = userRepository;
        this.weekReportRepository = weekReportRepository;
        this.contextRepository = contextRepository;
        this.randomSelectionRepository = randomSelectionRepository;
        this.rankRepository = rankRepository;
        this.detailRepository = detailRepository;
        this.voteRepository = voteRepository;
    }

    @Override
    public Page<WeekReport> getAll(String name, Pageable pageable) {
        return this.weekReportRepository.getAll(name, pageable);
    }

    @Override
    public WeekReport save(WeekReportModel request) {
        Assert.notNull(request.getReportTime(), "reportTime不能为空");
        WeekReport weekReport = new WeekReport();
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        weekReport.setCreateUser(user);
        weekReport.setReportTime(request.getReportTime());

        weekReport.setName("第" + ((int) this.weekReportRepository.countByDeletedIsFalse() + 1) + "次周汇报");

        /***
         * 1，有多少用户，创建多少内容数据
         * 2，拿到上一次汇报的数据（本周计划），赋值给本次汇报的数据（上周计划）
         */
        List<User> users = this.getUsers(request.getRoles());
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
        WeekReport topByOrderByIdDesc = this.weekReportRepository.findTopByAndDeletedIsFalseOrderByIdDesc();
        if (topByOrderByIdDesc != null) {
            List<Context> lastContexts = topByOrderByIdDesc.getContents();
            lastContexts.forEach(lastContext ->
                    contexts.stream()
                            .filter(context -> context.getUser().getId().equals(lastContext.getUser().getId()))
                            .findFirst()
                            .ifPresent(context -> {
                                if (lastContext.getRank() != null) {
                                    context.setLastRank(lastContext.getRank());
                                }
                                context.setLastStudyPlan(lastContext.getNextStudyPlan());
                            }));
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
        List<Context> contexts = this.weekReportRepository.findById(id).orElseThrow(EntityNotFoundException::new).getContents();
        Collections.sort(contexts, Comparator.comparing(Context::getLastRank, Comparator.nullsLast(Integer::compareTo)));
        return contexts;
    }

    @Override
    public List<Context> updateContext(Long id, List<Long> contextUserIds) {
        List<Context> contexts = this.getWeekReportContextsById(id);

        for (Context context : contexts) {
            for (Long contextUserId : contextUserIds) {
                if (context.getUser().getId().equals(contextUserId)) {
                    context.setRandom(true);
                    this.contextRepository.save(context);
                }
            }
        }

        return contexts;
    }


    @Override
    public WeekReport update(Long id, WeekReportDto.UpdateRequest updateRequest) {
        Assert.notNull(updateRequest.getReportTime(), "reportTime不能为空");
        Assert.notNull(updateRequest.getName(), "name不能为空");

        WeekReport weekReport = this.getById(id);
        weekReport.setReportTime(updateRequest.getReportTime());
        weekReport.setName(updateRequest.getName());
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

    /**
     * 根据汇报进行投票
     *
     * @param id         周汇报id
     * @param updateVote
     */
    @Override
    public Boolean updateVote(Long id, VoteDto.UpdateVote updateVote) {
        User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        List<Vote> votes = voteRepository.findByWeekReportIdAndVoteUserIdAndDeletedIsFalse(id, user.getId());

        List<Rank> ranks = this.rankRepository.findByWeekReportId(id);
        if (votes.size() > 0 || ranks.size() > 0) {
            return true;
        }
        WeekReport weekReport = this.getById(id);
        List<Context> contexts = this.getWeekReportContextsById(id);

        System.out.println("WeekReport " + id);
        System.out.println("user" + user.getId() + 1);
        // 处理结果
        for (Vote vote : votes) {
            System.out.println("Vote ID: " + vote.getId());
            // 可以根据需要打印其他属性
        }


        for (int i = 0; i < updateVote.getUserIds().size(); i++) {
            for (Context contest : contexts) {
                if (contest.getUser().getId().equals(updateVote.getUserIds().get(i))) {
                    contest.setScore((long) (i + 1) + contest.getScore());
                }
            }
        }
        weekReport.setContents(contexts);
        this.weekReportRepository.save(weekReport);
        return false;
    }

    /**
     * 周排名以及总排名
     *
     * @param id 周汇报id
     * @return
     */
    @Override
    public Boolean createRanking(Long id) {
        List<Rank> ranks = this.rankRepository.findByWeekReportId(id);
        if (ranks.size() > 0) {
            return true;
        }

        WeekReport weekReport = this.getById(id);
        List<Context> contexts = new ArrayList<>();
        contexts = weekReport.getContents();

        // 过滤出score不为零的Context并按score从低到高排序
        List<Context> nonZeroScoreContexts = contexts.stream()
                .filter(context -> context.getScore() != null && context.getScore() != 0)
                .sorted(Comparator.comparingLong(Context::getScore))
                .collect(Collectors.toList());

        int maxHigh = nonZeroScoreContexts.size();// 给非零分的Context设置rank

        // 初始化rank值
        int currentRank = 1;

        // 遍历排序后的集合，为每个元素设置rank值
        for (int i = 0; i < nonZeroScoreContexts.size(); i++) {
            // 如果不是第一个元素，并且当前元素的score与前一个元素的score相同，保持相同的rank值
            if (i > 0 && nonZeroScoreContexts.get(i).getScore().equals(nonZeroScoreContexts.get(i - 1).getScore())) {
                nonZeroScoreContexts.get(i).setRank(nonZeroScoreContexts.get(i - 1).getRank());
            } else {
                // 否则，使用当前rank值，并更新rank值
                nonZeroScoreContexts.get(i).setRank(currentRank);
                currentRank++;
            }
        }


        System.out.println("前" + maxHigh);
        for (Context context : contexts) {
            System.out.println("id: " + context.getUser().getId() + "   paim" + context.getRank());

        }
        // 找到最大的rank
        maxHigh = contexts.stream()
                .mapToInt(context -> context.getRank().intValue())
                .max()
                .orElse(0);

        System.out.println("zuida1:" + maxHigh);
        // 如果isAttend为true且score为0，直接排到倒数第二名
        List<Context> zeroScoreRandomTrueContexts = contexts.stream()
                .filter(context -> context.getAttend() != null && context.getAttend() && context.getScore() == 0)
                .collect(Collectors.toList());

        // 如果isAttend为false且score为0，排到倒数最后一名
        List<Context> zeroScoreRandomFalseContexts = contexts.stream()
                .filter(context -> context.getAttend() != null && !context.getAttend() && context.getScore() == 0)
                .collect(Collectors.toList());


        // 给attend为true且score为0的Context设置rank为倒数第二名
        if (zeroScoreRandomTrueContexts.size() > 0) {
            int lastRank = maxHigh + 1;
            for (Context context : zeroScoreRandomTrueContexts) {
                context.setRank(maxHigh + 1);
            }
        }

        if (zeroScoreRandomFalseContexts.size() > 0 && zeroScoreRandomTrueContexts.size() > 0) {
            for (Context context : zeroScoreRandomFalseContexts) {
                context.setRank(maxHigh + 2);
            }
        }

        if (zeroScoreRandomFalseContexts.size() > 0 && zeroScoreRandomTrueContexts.size() == 0) {
            for (Context context : zeroScoreRandomFalseContexts) {
                context.setRank(maxHigh + 1);
            }
        }

        weekReport.setContents(contexts);
        this.weekReportRepository.save(weekReport);
        this.overallRank(id);//生成总排名
        return false;
    }

    //总排名
    void overallRank(Long id) {
        WeekReport weekReport = this.getById(id);
        List<Context> contexts = weekReport.getContents();

        // 创建一个 Sort 对象，表示按照 ID 降序排列
        List<Rank> allRanks = this.rankRepository.findTop3ByOrderByIdDesc();
        int size = allRanks.size();
//        if (size > 3) {
//            allRanks = allRanks.subList(0, 3);
//        }

        Rank rank = new Rank();
        List<Detail> details = new ArrayList<Detail>();

        if (size > 0) {

            Long[][] ids = new Long[contexts.size()][3];

            // 初始化数组
            for (int i = 0; i < contexts.size(); i++) {
                ids[i][0] = 0L; // 设置第一列的值 id
                ids[i][1] = 0L; // 设置第二列的初始值为0L，分数
                ids[i][2] = 0L; // 设置第3列的初始值为0L，排名
            }

            System.out.println("----初始话后-----" + ids.length);
            for (Long[] row : ids) {
                System.out.println(Arrays.toString(row));
            }

            System.out.println("----contexts.size()-----" + contexts.size());

            for (int i = 0; i < contexts.size(); i++) {
                System.out.println("userid : " + contexts.get(i).getUser().getId());
                ids[i][0] = contexts.get(i).getUser().getId();//拿到id
                ids[i][1] = (contexts.get(i).getRank()).longValue();//排名
            }

            System.out.println("----再次初始话后-----" + ids.length);
            for (Long[] row : ids) {
                System.out.println(Arrays.toString(row));
            }
            System.out.println("size: " + size);
            System.out.println("allRanks:  " + allRanks.size());


            for (int z = 0; z < size; z++) {
                Rank rank1 = allRanks.get(z);
                for (int i = 0; i < contexts.size(); i++) {// 本周的排名
                    int x = 0;//用来确定本周的人 有没有在上次出现；
                    for (int j = 0; j < rank1.getDetail().size(); j++, x = j) {//上周的总排名

                        if (rank1.getDetail().get(j).getUser().getId().equals(ids[i][0])) {
                            System.out.println("判断有相等了，ids的第一例是" + ids[i][0] + "detail1的id是：" + rank1.getDetail().get(j).getUser().getId());
                            System.out.println("判断有相等了，ids的第二例是" + ids[i][1] + "detail1的排名是：" + rank1.getDetail().get(j).getRank());
                            ids[i][1] += rank1.getDetail().get(j).getRank();
                            break;
                        }
                    }
                    if (x == rank1.getDetail().size() && z == 0) {
                        ids[i][1] = ids[i][1] * (size + 1);
                    }
                }
            }

            System.out.println("----排除前-----");
            for (int i = 0; i < contexts.size(); i++) {
                for (int j = 0; j <= 2; j++) {
                    System.out.print(ids[i][j] + "   ");
                }
                System.out.println();
            }

            System.out.println("----排除后-----");
            // 使用Comparator对第二列进行排序，如果分数相同则按原始顺序
            Arrays.sort(ids, Comparator.comparingLong((Long[] a) -> a[1]).thenComparingLong(Arrays::hashCode));
            System.out.println("----分数-----");

            for (int i = 0; i < ids.length; i++) {
                System.out.println(Arrays.toString(ids[i]));
            }
            System.out.println("----分数-----");

            // 对第三列进行排名
            Long currentRank = 1L;
            for (int i = 0; i < ids.length; i++) {
                if (i > 0 && ids[i][1] != ids[i - 1][1]) {
                    // 分数不同，更新排名
                    currentRank++;
                }
                ids[i][2] = currentRank;
            }

            // 打印结果
            for (int i = 0; i < ids.length; i++) {
                System.out.println(Arrays.toString(ids[i]));
            }

            for (int i = 0; i < contexts.size(); i++) {
                Detail detail = new Detail();
                User user = new User();
                user.setId((ids[i][0]).longValue());
                detail.setUser(user);
                detail.setRank((ids[i][2]).intValue());
                this.detailRepository.save(detail);
                details.add(detail);
            }

        } else {
            // 没有上一个报告的情况处理
            System.out.println("没有上一个数据" + size);
            for (int i = 0; i < contexts.size(); i++) {
                Detail detail = new Detail();
                User user = new User();

                user.setId(contexts.get(i).getUser().getId());
                detail.setUser(user);
                detail.setRank(contexts.get(i).getRank().intValue());
                this.detailRepository.save(detail);
                details.add(detail);
            }

        }
        rank.setDetail(details);
        rank.setWeekReport(weekReport);
        this.rankRepository.save(rank);

    }

    /**
     * 得到用户
     */
    public List<User> getUsers(ArrayList<Role> roles) {
        Optional<List<User>> users = this.userRepository.findAllByRoleIn(roles);
        if (!users.isPresent()) {
            throw new RuntimeException("根据角色,没有找到相关用户");
        }

        return users.map(userList -> userList.stream()
                .filter(user -> !(!user.getStatus() || user.getDeleted()))
                .collect(Collectors.toList()))
                .orElse(Collections.emptyList());
    }
}
