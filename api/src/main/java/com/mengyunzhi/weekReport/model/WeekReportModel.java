package com.mengyunzhi.weekReport.model;

import com.mengyunzhi.weekReport.entity.Role;
import lombok.Getter;

import java.sql.Timestamp;
import java.util.ArrayList;

public class WeekReportModel {
    @Getter
    Timestamp reportTime;

    @Getter
    ArrayList<Role> roles;
}
