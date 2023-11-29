package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.Context;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.PagingAndSortingRepository;

public interface ContextRepository extends PagingAndSortingRepository<Context,Long>, JpaRepository<Context, Long> {
}
