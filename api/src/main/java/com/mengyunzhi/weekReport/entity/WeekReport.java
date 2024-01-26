package com.mengyunzhi.weekReport.entity;

import com.fasterxml.jackson.annotation.JsonView;
import lombok.Data;
import lombok.EqualsAndHashCode;
import org.hibernate.annotations.SQLDelete;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.ManyToOne;
import javax.persistence.OneToMany;
import java.sql.Timestamp;
import java.util.List;

/**
 * 周汇报实体
 * @author kexiaobin
 */
@EqualsAndHashCode(callSuper = true)
@Entity
@Data
@SQLDelete(sql = "update `week_report` set deleted = 1, delete_at = UNIX_TIMESTAMP() where id = ?")
public class WeekReport extends BaseEntity<Long> {
    private String name;

    /*汇报内容*/
    @OneToMany
    private List<Context> contents;

    /*汇报时间*/
    private Timestamp reportTime;

    /*创建汇报的人*/
    @ManyToOne
    @JsonView(CreateUserJsonView.class)
    private User createUser;

    public static interface CreateUserJsonView {
    }
}
