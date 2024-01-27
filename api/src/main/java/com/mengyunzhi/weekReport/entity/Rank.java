package com.mengyunzhi.weekReport.entity;

import javax.persistence.*;
import java.util.List;

/**
 * 总排名实体
 */
@Entity
public class Rank extends BaseEntity<Long> {

    @OneToMany
    private List<Detail> detail;

    @OneToOne
    private WeekReport weekReport;

    public List<Detail> getDetail() {
        return detail;
    }

    public void setDetail(List<Detail> detail) {
        this.detail = detail;
    }

    public WeekReport getWeekReport() {
        return weekReport;
    }

    public void setWeekReport(WeekReport weekReport) {
        this.weekReport = weekReport;
    }
}
