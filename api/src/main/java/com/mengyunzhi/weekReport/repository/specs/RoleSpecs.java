package com.mengyunzhi.weekReport.repository.specs;

import com.mengyunzhi.weekReport.entity.Role;
import org.springframework.data.jpa.domain.Specification;


public class RoleSpecs {
    static public Specification<Role> exclusionAdmin() {
        return (root, criteriaQuery, criteriaBuilder) ->
                criteriaBuilder.notEqual(root.get("name"), Role.ROLE_ADMIN);
    }
}
