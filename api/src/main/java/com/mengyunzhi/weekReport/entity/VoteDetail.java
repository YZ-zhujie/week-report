package com.mengyunzhi.weekReport.entity;

import com.fasterxml.jackson.annotation.JsonView;
import lombok.Data;

import javax.persistence.Entity;
import javax.persistence.ManyToOne;

@Entity
@Data
public class VoteDetail extends BaseEntity<Long> {
    private Integer rank;

    @ManyToOne
    private User user;
}
