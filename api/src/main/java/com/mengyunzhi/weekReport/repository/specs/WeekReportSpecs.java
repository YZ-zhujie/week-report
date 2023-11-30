package com.mengyunzhi.weekReport.repository.specs;

import com.mengyunzhi.weekReport.entity.WeekReport;
import org.springframework.data.jpa.domain.Specification;

import javax.persistence.criteria.JoinType;


public class WeekReportSpecs {
    public static Specification<WeekReport> containingUserName(String name) {
        if (name != null) {
            return (root, criteriaQuery, criteriaBuilder) ->
                    criteriaBuilder.like(root.join("createUser", JoinType.LEFT).get("name").as(String.class), String.format("%%%s%%", name));
        } else {
            return Specification.where(null);
        }
    }
}
