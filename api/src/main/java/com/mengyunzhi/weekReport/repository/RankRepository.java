package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.Rank;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.PagingAndSortingRepository;


public interface RankRepository extends PagingAndSortingRepository<Rank, Long>, JpaRepository<Rank, Long> {

}