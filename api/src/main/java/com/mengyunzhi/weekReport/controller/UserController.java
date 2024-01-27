package com.mengyunzhi.weekReport.controller;

import com.fasterxml.jackson.annotation.JsonView;
import com.mengyunzhi.weekReport.dto.UserDto;
import com.mengyunzhi.weekReport.entity.User;
import com.mengyunzhi.weekReport.service.UserService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.SortDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
import java.security.Principal;
import java.util.Optional;

import java.util.*;

@RestController
@RequestMapping("user")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("login")
    public User login(Principal principal) {
        return this.userService.findByUsername(principal.getName());
    }

    @GetMapping("currentLoginUser")
    @JsonView(GetCurrentLoginUser.class)
    public User getCurrentLoginUser() {
        Optional<User> user = this.userService.getCurrentLoginUser();
        if (user.isPresent()) {
            return this.userService.getById(user.get().getId());
        }
        return null;
    }

    @GetMapping("logout")
    public void logout(HttpServletRequest request, HttpServletResponse response) {
        // 获取用户认证信息
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        // 存在认证信息，注销
        if (authentication != null) {
            new SecurityContextLogoutHandler().logout(request, response, authentication);
        }
    }

    @GetMapping("page")
    @JsonView(PageJsonView.class)
    Page<User> page(@SortDefault.SortDefaults(@SortDefault(sort = "id", direction = Sort.Direction.DESC))
                    Pageable pageable, @RequestParam(defaultValue = "") String name) {
        return this.userService.page(name, pageable);
    }

    @GetMapping("getFrozen")
    List<User> getFrozen() {
        return this.userService.getFrozen();
    }

    @PostMapping()
    User save(@RequestBody UserDto.SaveRequest request) {
        return this.userService.save(request);
    }

    @GetMapping("{id}")
    @JsonView(GetByIdJsonView.class)
    User getById(@PathVariable Long id) {
        return this.userService.getById(id);
    }

    @PutMapping("{id}")
    User update(@PathVariable Long id, @RequestBody UserDto.UpdateRequest updateRequest) {
        return this.userService.update(id, updateRequest);
    }

    @DeleteMapping("{id}")
    void delete(@PathVariable Long id) {
        this.userService.delete(id);
    }

    @PutMapping("resetPassword/{id}")
    String resetPassword(@PathVariable Long id) {
        return this.userService.resetPassword(id);
    }

    @PutMapping("changeStatus/{id}")
    Boolean changeState(@PathVariable Long id) {
        return this.userService.changeState(id);
    }

    @GetMapping("checkPasswordIsRight")
    public Boolean checkPasswordIsRight(@RequestParam String oldPassword) {
       return  this.userService.checkPasswordIsRight(oldPassword);
    }

    @PutMapping("updatePassword")
    public void updatePassword(@RequestBody UserDto.UpdatePassword request) {
        this.userService.updatePassword(request.getOldPassword(), request.getNewPassword());
    }

    @GetMapping("contactPhone/{id}")
    @JsonView(GetContactPhoneJsonView.class)
    public String contactPhone(@PathVariable Long id) {
        return this.userService.getContactPhone(id);
    }

    @GetMapping("usernameExist")
    public boolean usernameExist(@RequestParam String username) {
        return this.userService.existsByUsername(username);
    }

    @GetMapping("contactPhoneExist")
    public boolean contactPhoneExist(@RequestParam String contactPhone) {
        return this.userService.contactPhoneExist(contactPhone);
    }

    @PostMapping("batchSave")
    public void batchSave(@Valid @RequestBody List<UserDto.BatchRequest> request) {
        this.userService.saveAll(request);
    }

    interface PageJsonView {
    }

    interface GetByIdJsonView extends User.ContactPhoneJsonView {
    }

    interface GetContactPhoneJsonView extends User.ContactPhoneJsonView {
    }

    interface GetCurrentLoginUser {}
}
