package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.WeekReport;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.PagingAndSortingRepository;

public interface WeekReportRepository extends PagingAndSortingRepository<WeekReport, Long>, JpaRepository<WeekReport, Long> {
    Page<WeekReport> findAll(Pageable pageable);

}
