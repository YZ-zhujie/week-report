package com.mengyunzhi.weekReport.repository;

import com.mengyunzhi.weekReport.entity.User;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.PagingAndSortingRepository;

import java.util.Optional;

public interface UserRepository extends PagingAndSortingRepository<User, Long>, JpaSpecificationExecutor<User> {
    Optional<User> findByUsernameAndDeletedIsFalse(String username);
}
