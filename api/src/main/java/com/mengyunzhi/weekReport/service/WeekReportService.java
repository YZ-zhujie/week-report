package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.dto.VoteDto;
import com.mengyunzhi.weekReport.dto.WeekReportDto;
import com.mengyunzhi.weekReport.entity.Context;
import com.mengyunzhi.weekReport.entity.User;
import com.mengyunzhi.weekReport.entity.WeekReport;
import com.mengyunzhi.weekReport.model.WeekReportModel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface WeekReportService {

    Page<WeekReport> getAll(String name, Pageable pageable);

    WeekReport save(WeekReportModel request);

    List<Context> getWeekReportContextsById(Long id);

    List<Context> updateContext(Long id, List<Long> contextUserIds);

    WeekReport update(Long id, WeekReportDto.UpdateRequest updateRequest);

    WeekReport getById(Long id);

    void delete(Long id);

    List<User> getContextUsers(Long id);

    Boolean updateVote(Long id, VoteDto.UpdateVote updateVote);

    Boolean createRanking(Long id);
}
