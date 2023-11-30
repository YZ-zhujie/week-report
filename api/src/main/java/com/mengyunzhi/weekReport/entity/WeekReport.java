package com.mengyunzhi.weekReport.entity;

import org.hibernate.annotations.SQLDelete;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.ManyToOne;
import javax.persistence.OneToMany;
import java.sql.Timestamp;
import java.util.List;

/**
 * 周汇报实体
 */
@Entity
@SQLDelete(sql = "update `week_report` set deleted = 1, delete_at = UNIX_TIMESTAMP() where id = ?")
public class WeekReport extends BaseEntity<Long> {
    /*汇报内容*/
    @OneToMany
    private List<Context> contents;

    /*汇报时间*/
    private Timestamp reportTime;

    /*创建汇报的人*/
    @ManyToOne
    private User createUser;

    public List<Context> getContents() {
        return contents;
    }

    public void setContents(List<Context> contents) {
        this.contents = contents;
    }

    public Timestamp getReportTime() {
        return reportTime;
    }

    public void setReportTime(Timestamp reportTime) {
        this.reportTime = reportTime;
    }

    public User getCreateUser() {
        return createUser;
    }

    public void setCreateUser(User createUser) {
        this.createUser = createUser;
    }
}
