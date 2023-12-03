package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.entity.Role;
import com.mengyunzhi.weekReport.repository.RoleRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoleServiceImpl implements RoleService {
    private final Logger logger = LoggerFactory.getLogger(this.getClass());
    private final RoleRepository roleRepository;

    public RoleServiceImpl(RoleRepository roleRepository) {
        this.roleRepository = roleRepository;
    }

    @Override
    public List<Role> getAll() {
        return (List<Role>) this.roleRepository.findAll();
    }

    @Override
    public List<Role> getExclusionAdmin() {
        return this.roleRepository.findAllExclusionAdmin();
    }
}
