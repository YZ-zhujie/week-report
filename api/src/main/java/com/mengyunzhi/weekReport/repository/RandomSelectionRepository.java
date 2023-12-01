package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.RandomSelection;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.PagingAndSortingRepository;

public interface RandomSelectionRepository extends PagingAndSortingRepository<RandomSelection, Long>, JpaSpecificationExecutor<RandomSelection> {
}
