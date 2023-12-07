package com.mengyunzhi.weekReport.repository.specs;

import com.mengyunzhi.weekReport.entity.Vote;
import org.springframework.data.jpa.domain.Specification;

import javax.persistence.criteria.JoinType;

public class VoteSpecs {

    static public Specification<Vote> containingWeekReportName(String name) {
        if (name != null) {
            return (root, criteriaQuery, criteriaBuilder) ->
                    criteriaBuilder.like(root.join("weekReport", JoinType.LEFT).get("name"), String.format("%s%%", name));
        } else {
            return Specification.where(null);
        }
    }


    static public Specification<Vote> beLongUser(Long id) {
        if (id != null) {
            return (root, criteriaQuery, criteriaBuilder) ->
                    criteriaBuilder.equal(root.join("voteUser", JoinType.LEFT).get("id"), id);
        } else {
            return Specification.where(null);
        }
    }
}
