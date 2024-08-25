package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.Role;
import com.mengyunzhi.weekReport.entity.User;
import com.mengyunzhi.weekReport.repository.specs.UserSpecs;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.PagingAndSortingRepository;
import org.springframework.util.Assert;


import javax.validation.constraints.NotNull;
import java.util.Optional;
import java.util.List;

public interface UserRepository extends PagingAndSortingRepository<User, Long>, JpaSpecificationExecutor<User> {
    Optional<User> findByUsernameAndDeletedIsFalse(String username);

    default Page<User> getAll(String name, @NotNull Pageable pageable) {
        Assert.notNull(pageable, "pageable不能为null");
        Specification<User> specification = UserSpecs.containingName(name);
        return this.findAll(specification, pageable);
    }

    Optional<User> findByUsernameAndStatusIsTrueAndDeletedIsFalse(String username);

    boolean existsByUsernameAndDeletedIsFalse(String username);

    boolean existsByContactPhoneAndDeletedIsFalse(String contactPhone);

    default List<User> findByRoleIsUser() {
        Specification specification = UserSpecs.exclusionAdmin().and(UserSpecs.exclusionOldUser()).and(UserSpecs.deletedIsFalse()).and(UserSpecs.statusIsTrue());
        return this.findAll(specification);
    }

    List<User> findByIdIn(List<Long> userIds);

    Optional<List<User>> findAllByRoleIn(List<Role> roles);
}
