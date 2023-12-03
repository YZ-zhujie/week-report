package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.Vote;
import com.mengyunzhi.weekReport.repository.specs.VoteSpecs;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.PagingAndSortingRepository;
import org.springframework.util.Assert;

import javax.validation.constraints.NotNull;

public interface VoteRepository extends PagingAndSortingRepository<Vote, Long>, JpaSpecificationExecutor<Vote> {

    default Page<Vote> getAll(String name, @NotNull Pageable pageable) {
        Assert.notNull(pageable, "pageable不能为null");
        Specification<Vote> specification = VoteSpecs.containingVotorUserName(name);
        return this.findAll(specification, pageable);
    }


}
