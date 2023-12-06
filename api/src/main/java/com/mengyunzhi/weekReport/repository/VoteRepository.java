package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.Vote;
import com.mengyunzhi.weekReport.repository.specs.VoteSpecs;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.PagingAndSortingRepository;
import org.springframework.util.Assert;

import javax.validation.constraints.NotNull;
import java.util.List;

public interface VoteRepository extends PagingAndSortingRepository<Vote, Long>, JpaSpecificationExecutor<Vote>, JpaRepository<Vote, Long> {

    /**
     * 获取全部投票记录
     */
    default Page<Vote> getAll(String name, @NotNull Pageable pageable) {
        Assert.notNull(pageable, "pageable不能为null");
        Specification<Vote> specification = VoteSpecs.containingWeekReportName(name);
        return this.findAll(specification, pageable);
    }

    /**
     * 根据周汇报和用户获取投票信息
     */
    List<Vote> findByWeekReportIdAndVoteUserIdAndDeletedIsFalse(Long weekReportId, Long voteUserId);

    /**
     * 当前登陆用户获取当前的投票记录
     */
    default Page<Vote> getVoteById(Long id, String name, @NotNull Pageable pageable) {
        Assert.notNull(pageable, "pageable不能为null");
        Specification<Vote> specification = VoteSpecs.containingWeekReportName(name).and(VoteSpecs.beLongUser(id));
        return this.findAll(specification, pageable);
    }
}
