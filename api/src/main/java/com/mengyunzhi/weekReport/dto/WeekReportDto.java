package com.mengyunzhi.weekReport.dto;

import lombok.Data;

import java.sql.Timestamp;

public class WeekReportDto {

    @Data
    public static class SaveRequest {
        private Timestamp reportTime;
    }

    @Data
    public static class UpdateRequest extends SaveRequest {}
}
