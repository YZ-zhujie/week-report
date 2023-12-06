package com.mengyunzhi.weekReport.dto;

import com.mengyunzhi.weekReport.entity.User;
import lombok.Data;

import javax.persistence.OneToOne;
import java.util.List;

public class ContextDto {

    @Data
    public static class SaveRequest {
        /*汇报内容的所属者*/
        @OneToOne
        private User user;
        /*上周的学习计划*/
        private String lastStudyPlan;
        /*下周的学习计划*/
        private String nextStudyPlan;
        /*上周学习情况的完成情况*/
        private String finishStatus ;
        /*是否选中需要参与本周汇报*/
        private Boolean random;
        /*考勤*/
        private Boolean isAttend;
        /*排名*/
        private Number rank;
    }

    @Data
    public static class UpdateContext {
        private List<Long> contextUserIds;
    }

    @Data
    public static class Update {
        private String lastStudyPlan;
        /*下周的学习计划*/
        private String nextStudyPlan;
        /*上周学习情况的完成情况*/
        private Integer finishStatus;
        /*考勤*/
        private Boolean attend;

        private Long weekReportId;
    }
}
