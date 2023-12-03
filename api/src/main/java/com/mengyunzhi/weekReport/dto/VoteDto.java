package com.mengyunzhi.weekReport.dto;

import lombok.Data;

import java.util.List;

public class VoteDto {

    @Data
    public static class UpdateVote {
        private List<Long> userIds;
    }
}
