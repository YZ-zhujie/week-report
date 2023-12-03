package com.mengyunzhi.weekReport.entity;

import lombok.Data;

import javax.persistence.Entity;
import javax.persistence.ManyToOne;

@Entity
@Data
public class VoteDetail extends BaseEntity<Long> {
    private Integer rank;

    @ManyToOne
    private User detailUser;
}
