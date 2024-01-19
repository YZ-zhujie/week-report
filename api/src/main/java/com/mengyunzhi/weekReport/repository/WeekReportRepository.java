package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.WeekReport;
import com.mengyunzhi.weekReport.repository.specs.WeekReportSpecs;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.PagingAndSortingRepository;

import java.util.Optional;

/**
 * @author kexiaobin
 */
public interface WeekReportRepository extends PagingAndSortingRepository<WeekReport, Long>, JpaSpecificationExecutor<WeekReport> {

    default Page<WeekReport> getAll(String name, Pageable pageable) {
        Specification specification = WeekReportSpecs.containingUserName(name);
        return this.findAll(specification, pageable);
    }

    WeekReport findTopByAndDeletedIsFalseOrderByIdDesc();

    Optional<WeekReport> findFirstByIdGreaterThanAndDeletedIsFalseOrderByIdDesc(Long weekReportId);

    long countByDeletedIsFalse();

}
