package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.dto.WeekReportDto;
import com.mengyunzhi.weekReport.entity.Context;
import com.mengyunzhi.weekReport.entity.WeekReport;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface WeekReportService {

    Page<WeekReport> getAll(Pageable pageable);

    WeekReport save(WeekReportDto.SaveRequest request);

    List<Context> getWeekReportContextsById(Long id);

    List<Context> updateContextAction(Long id, List<Long> contextUserIds);
}
