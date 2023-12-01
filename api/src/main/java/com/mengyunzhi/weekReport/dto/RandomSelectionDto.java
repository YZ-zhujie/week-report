package com.mengyunzhi.weekReport.dto;

import com.mengyunzhi.weekReport.entity.User;
import lombok.Data;

import java.util.List;

public class RandomSelectionDto {

    @Data
    public static class SaveRandomSelection {
        private List<User> users;
    }

}
