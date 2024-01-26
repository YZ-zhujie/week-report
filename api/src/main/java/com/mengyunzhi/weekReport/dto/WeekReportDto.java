package com.mengyunzhi.weekReport.dto;

import lombok.Data;
import lombok.EqualsAndHashCode;

import java.sql.Timestamp;

public class WeekReportDto {

    @Data
    public static class SaveRequest {
        private Timestamp reportTime;
    }

    @EqualsAndHashCode(callSuper = true)
    @Data
    public static class UpdateRequest extends SaveRequest {
        private String name;
    }
}
