package com.mengyunzhi.weekReport.aspect;

import com.mengyunzhi.weekReport.dto.ContextDto;
import com.mengyunzhi.weekReport.entity.Context;
import com.mengyunzhi.weekReport.entity.WeekReport;
import com.mengyunzhi.weekReport.repository.ContextRepository;
import com.mengyunzhi.weekReport.repository.WeekReportRepository;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.annotation.AfterReturning;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.util.*;

/**
 * @author kexiaobin
 */
@Aspect
@Component
public class WeekReportAspect {
    private final Logger logger = LoggerFactory.getLogger(this.getClass());
    private final WeekReportRepository weekReportRepository;
    private final ContextRepository contextRepository;

    public WeekReportAspect(WeekReportRepository weekReportRepository, ContextRepository contextRepository) {
        this.weekReportRepository = weekReportRepository;
        this.contextRepository = contextRepository;
    }


    @AfterReturning(value = "execution(* com.mengyunzhi.weekReport.service.ContextService.update(..))", returning = "result")
    public void updateNextWeekReportContext(JoinPoint joinPoint, Object result) {
        Object[] args = joinPoint.getArgs();
        Context context = (Context) result;

        if (args.length > 1 && args[1] instanceof ContextDto.Update) {
            ContextDto.Update update = (ContextDto.Update) args[1];
            Long weekReportId = update.getWeekReportId();
            WeekReport weekReport = this.weekReportRepository.findFirstByIdGreaterThanAndDeletedIsFalseOrderByIdDesc(weekReportId).orElse(null);
            if (weekReport != null) {
                List<Context> contexts = weekReport.getContents();
                contexts.stream().filter(v -> context.getUser().getId().equals(v.getUser().getId())).findFirst().ifPresent(v -> {
                    v.setLastStudyPlan(context.getNextStudyPlan());
                    this.contextRepository.save(v);
                });
            }
        }
    }
}
