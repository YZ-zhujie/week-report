package com.mengyunzhi.weekReport.repository.specs;

import com.mengyunzhi.weekReport.entity.Vote;
import org.springframework.data.jpa.domain.Specification;

import javax.persistence.criteria.JoinType;

public class VoteSpecs {

    static public Specification<Vote> containingVotorUserName(String name) {
        if (name != null) {
            return (root, criteriaQuery, criteriaBuilder) ->
                    criteriaBuilder.notEqual(root.join("votorUser", JoinType.LEFT).get("name"), String.format("%s%%", name));
        } else {
            return Specification.where(null);
        }
    }
}
