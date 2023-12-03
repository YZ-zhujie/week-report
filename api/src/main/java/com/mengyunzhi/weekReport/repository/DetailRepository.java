package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.Detail;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.PagingAndSortingRepository;

public interface DetailRepository extends PagingAndSortingRepository<Detail,Long>, JpaRepository<Detail, Long> {
}
