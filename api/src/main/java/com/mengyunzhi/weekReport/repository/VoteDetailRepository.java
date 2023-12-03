package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.VoteDetail;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.PagingAndSortingRepository;

public interface VoteDetailRepository extends PagingAndSortingRepository<VoteDetail, Long>, JpaSpecificationExecutor<VoteDetail> {
}
