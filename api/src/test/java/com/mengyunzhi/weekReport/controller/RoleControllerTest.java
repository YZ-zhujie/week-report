package com.mengyunzhi.weekReport.controller;

import com.mengyunzhi.weekReport.entity.Role;
import com.mengyunzhi.weekReport.service.RoleService;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

import java.util.Arrays;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.*;

class RoleControllerTest extends ControllerTest {

    @MockBean
    RoleService roleService;

    static Role getOneRole() {
        Role role = new Role();
        role.setId(new Random().nextLong());
        role.setName(Role.ROLE_ADMIN);
        role.setWeight(Role.WEIGHT_ADMIN);
        return role;
    }

    @Test
    public void getAll() throws Exception {
        Role role = RoleControllerTest.getOneRole();

        Mockito.doReturn(Arrays.asList(role)).when(this.roleService).getAll();

        this.mockMvc.perform(MockMvcRequestBuilders.get("/role/getAll")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].weight").exists())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].name").exists());
    }
}