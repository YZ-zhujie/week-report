package com.mengyunzhi.weekReport.aspect;

import com.mengyunzhi.weekReport.entity.Context;
import com.mengyunzhi.weekReport.entity.RandomSelection;
import com.mengyunzhi.weekReport.entity.User;
import com.mengyunzhi.weekReport.entity.WeekReport;
import com.mengyunzhi.weekReport.repository.RandomSelectionRepository;
import com.mengyunzhi.weekReport.repository.UserRepository;
import com.mengyunzhi.weekReport.repository.WeekReportRepository;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

import javax.persistence.EntityNotFoundException;
import java.util.List;
import java.util.stream.Collectors;

/**
 * 保存选人记录的切面
 */
@Aspect
@Component
public class RandomSelectionAspect {
    private final WeekReportRepository weekReportRepository;
    private final RandomSelectionRepository randomSelectionRepository;
    private final UserRepository userRepository;

    public RandomSelectionAspect(WeekReportRepository weekReportRepository, RandomSelectionRepository randomSelectionRepository, UserRepository userRepository) {
        this.weekReportRepository = weekReportRepository;
        this.randomSelectionRepository = randomSelectionRepository;
        this.userRepository = userRepository;
    }

    @AfterReturning(value = "execution(* com.mengyunzhi.weekReport.service.WeekReportService.updateContext(..))",
            returning = "result")
    public void save(JoinPoint joinPoint, Object result) {
        try {
            Object[] args = joinPoint.getArgs();
            Long id = (Long) args[0];
            List<Context> contexts = (List<Context>) result;

            WeekReport weekReport = this.weekReportRepository.findById(id).get();
            List<User> users = contexts.stream()
                    .filter(context -> context.getRandom().equals(true))
                    .map(context -> this.userRepository.findById(context.getUser().getId()).orElseThrow(EntityNotFoundException::new))
                    .collect(Collectors.toList());

            this.saveRandomSelection(weekReport, users);
        } catch (Exception e) {
            throw new RuntimeException("当前选人不成功，请确保选人成功");
        }
    }

    public void saveRandomSelection(WeekReport weekReport, List<User> users) {
        RandomSelection randomSelection = new RandomSelection();
        randomSelection.setUsers(users);
        randomSelection.setWeekReport(weekReport);
        this.randomSelectionRepository.save(randomSelection);
    }
}
