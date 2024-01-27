package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.dto.UserDto;
import com.mengyunzhi.weekReport.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

public interface UserService {

    User findByUsername(String username);

    Optional<User> getCurrentLoginUser();

    User getById(Long id);

    User save(UserDto.SaveRequest request);

    User update(Long id, UserDto.UpdateRequest updateRequest);

    void delete(Long id);

    Page<User> page(String name, Pageable pageable);

    String resetPassword(Long id);

    Boolean changeState(Long id);

    Boolean checkPasswordIsRight(String oldPassword);

    void updatePassword(String oldPassword, String newPassword);

    String getContactPhone(Long id);

    boolean existsByUsername(String username);

    boolean contactPhoneExist(String contactPhone);

    void saveAll(List<UserDto.BatchRequest> request);

    List<User> getFrozen();
}
