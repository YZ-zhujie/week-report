package com.mengyunzhi.weekReport.entity;

import javax.persistence.Entity;
import javax.persistence.OneToOne;

@Entity
public class Detail extends BaseEntity<Long> {
    //本次排名
    private int rank;


    @OneToOne
    private User user;

    public int getRank() {
        return rank;
    }

    public void setRank(int rank) {
        this.rank = rank;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

}
