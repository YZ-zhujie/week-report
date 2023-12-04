package com.mengyunzhi.weekReport.entity;

import lombok.Data;

import javax.persistence.Entity;
import javax.persistence.ManyToMany;
import javax.persistence.ManyToOne;
import javax.persistence.OneToMany;
import java.util.List;

@Entity
@Data
public class RandomSelection extends BaseEntity<Long> {

    /** 选到的人*/
    @ManyToMany
    private List<User> users;

    @ManyToOne
    private WeekReport weekReport;
}
