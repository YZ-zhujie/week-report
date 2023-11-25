package com.mengyunzhi.weekReport.controller;

import com.fasterxml.jackson.annotation.JsonView;
import com.mengyunzhi.weekReport.entity.User;
import com.mengyunzhi.weekReport.service.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.security.Principal;
import java.util.Optional;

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

    @GetMapping("getCurrentLoginUser")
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
}
