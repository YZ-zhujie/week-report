package com.mengyunzhi.weekReport.repository.specs;

import com.mengyunzhi.weekReport.entity.Role;
import com.mengyunzhi.weekReport.entity.User;
import org.springframework.data.jpa.domain.Specification;

import javax.persistence.criteria.JoinType;

public class UserSpecs {

    static public Specification<User> containingName(String name) {
        if (name != null) {
            return (root, criteriaQuery, criteriaBuilder) -> criteriaBuilder.like(root.get("name").as(String.class), String.format("%%%s%%", name));
        } else {
            return Specification.where(null);
        }
    }

    static public Specification<User> exclusionAdmin() {
        return (root, criteriaQuery, criteriaBuilder) ->
                criteriaBuilder.notEqual(root.join("role", JoinType.LEFT).get("name"), Role.ROLE_ADMIN);
    }

    static public Specification<User> exclusionOldUser() {
        return (root, criteriaQuery, criteriaBuilder) ->
                criteriaBuilder.notEqual(root.join("role", JoinType.LEFT).get("name"), Role.ROLE_OLD_USER);
    }

    static public Specification<User> deletedIsFalse() {
        return (root, criteriaQuery, criteriaBuilder) -> criteriaBuilder.equal(root.get("deleted"), false);
    }

    static public Specification<User> statusIsTrue() {
        return (root, criteriaQuery, criteriaBuilder) -> criteriaBuilder.equal(root.get("status"), true);
    }

}
