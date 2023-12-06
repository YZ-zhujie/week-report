package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.Role;
import com.mengyunzhi.weekReport.repository.specs.RoleSpecs;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.PagingAndSortingRepository;

import java.util.List;
import java.util.Optional;

public interface RoleRepository extends PagingAndSortingRepository<Role, Long>, JpaSpecificationExecutor<Role> {

    default List<Role> findAllExclusionAdmin() {
        Specification specification = RoleSpecs.exclusionAdmin();
        return this.findAll(specification);
    }

    default Optional<Role> findName() {
        Specification<Role> roleSpecification = RoleSpecs.equalUser();
        return this.findOne(roleSpecification);
    }
}
