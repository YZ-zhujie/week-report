package com.mengyunzhi.weekReport.controller;

import com.mengyunzhi.weekReport.entity.Role;
import com.mengyunzhi.weekReport.service.RoleService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("role")
public class RoleController {

    private final RoleService roleService;


    public RoleController(RoleService roleService) {
        this.roleService = roleService;
    }

    @GetMapping("getAll")
    List<Role> getAll() {
        return this.roleService.getAll();
    }


    @GetMapping("getExclusionAdmin")
    List<Role> getExclusionAdmin() {
        return this.roleService.getExclusionAdmin();
    }

}
