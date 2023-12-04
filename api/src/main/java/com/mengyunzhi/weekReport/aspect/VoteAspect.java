package com.mengyunzhi.weekReport.aspect;

import com.mengyunzhi.weekReport.dto.VoteDto;
import com.mengyunzhi.weekReport.entity.User;
import com.mengyunzhi.weekReport.entity.Vote;
import com.mengyunzhi.weekReport.entity.VoteDetail;
import com.mengyunzhi.weekReport.repository.*;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.After;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import javax.persistence.EntityNotFoundException;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * 保存投票的记录的切面
 */
@Aspect
@Component
public class VoteAspect {
    private final VoteRepository voteRepository;
    private final UserRepository userRepository;
    private final VoteDetailRepository voteDetailRepository;
    private final WeekReportRepository weekReportRepository;

    public VoteAspect(VoteRepository voteRepository,
                      UserRepository userRepository,
                      VoteDetailRepository voteDetailRepository, WeekReportRepository weekReportRepository, RandomSelectionRepository randomSelectionRepository) {
        this.voteRepository = voteRepository;
        this.userRepository = userRepository;
        this.voteDetailRepository = voteDetailRepository;
        this.weekReportRepository = weekReportRepository;
    }

    @AfterReturning(value = "execution(* com.mengyunzhi.weekReport.service.WeekReportService.updateVote(..))",
            returning = "result")
    public void beforeSave(JoinPoint joinPoint, Object result) {
        Boolean status = (Boolean) result;
        Object[] args = joinPoint.getArgs();
        Long weekReportId = (Long) args[0];

        if (status.equals(false) && args.length > 1 && args[1] instanceof VoteDto.UpdateVote) {
            VoteDto.UpdateVote updateVote = (VoteDto.UpdateVote) args[1];
            Vote vote = new Vote();
            User user = (User) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
            vote.setVoteUser(user);
            vote.setVoteDetails(this.getVoteDetail(updateVote));
            vote.setWeekReport(this.weekReportRepository.findById(weekReportId).get());
            this.voteRepository.save(vote);
        }
    }

    /**
     * 投票详细
     */
    public List<VoteDetail> getVoteDetail(VoteDto.UpdateVote updateVote) {
        List<VoteDetail> voteDetails = new ArrayList<>();
        AtomicInteger i = new AtomicInteger(0);
        updateVote.getUserIds().forEach(v -> {
            User user = this.userRepository.findById(v).orElseThrow(EntityNotFoundException::new);
            VoteDetail voteDetail = new VoteDetail();
            voteDetail.setRank(i.incrementAndGet());
            voteDetail.setUser(user);
            voteDetails.add(voteDetail);
        });
        return (List<VoteDetail>) this.voteDetailRepository.saveAll(voteDetails);
    }
}
