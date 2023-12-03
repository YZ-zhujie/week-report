package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.entity.Role;

import java.util.List;

public interface RoleService {

    List<Role> getAll();

    List<Role> getExclusionAdmin();
}
