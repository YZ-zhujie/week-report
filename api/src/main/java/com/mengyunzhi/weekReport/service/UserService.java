package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.entity.User;

import java.util.Optional;

public interface UserService {

    User findByUsername(String username);

    Optional<User> getCurrentLoginUser();

    User getById(Long id);
}
