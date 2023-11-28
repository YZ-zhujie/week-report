package com.mengyunzhi.weekReport.repository.specs;

import com.mengyunzhi.weekReport.entity.User;
import org.springframework.data.jpa.domain.Specification;

public class UserSpecs {

    static public Specification<User> containingName(String name) {
        if (name != null) {
            return (root, criteriaQuery, criteriaBuilder) -> criteriaBuilder.like(root.get("name").as(String.class), String.format("%%%s%%", name));
        } else {
            return Specification.where(null);
        }
    }

}
