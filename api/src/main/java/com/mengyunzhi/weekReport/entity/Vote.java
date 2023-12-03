package com.mengyunzhi.weekReport.entity;

import lombok.Data;

import javax.persistence.Entity;
import javax.persistence.ManyToMany;
import javax.persistence.ManyToOne;
import java.util.List;

@Entity
@Data
public class Vote extends BaseEntity<Long> {

    @ManyToOne
    private User voteUser;

    @ManyToMany
    private List<VoteDetail> voteDetails;

    @ManyToOne
    private WeekReport weekReport;
}
