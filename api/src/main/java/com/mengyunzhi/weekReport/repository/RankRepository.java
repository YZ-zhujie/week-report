package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.Rank;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.PagingAndSortingRepository;

import java.util.List;
import java.util.Optional;


public interface RankRepository extends PagingAndSortingRepository<Rank, Long>, JpaRepository<Rank, Long> {
   List<Rank> findByWeekReportId(Long weekReportId);

   List<Rank> findTop3ByOrderByIdDesc();

}