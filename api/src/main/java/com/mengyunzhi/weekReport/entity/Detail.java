package com.mengyunzhi.weekReport.entity;

import javax.persistence.Embeddable;
import javax.persistence.Entity;
import javax.persistence.ManyToOne;

@Entity
public class Detail extends BaseEntity<Long> {
    //本次排名
    private int rank;

    //上次排名
    private int lastRank;
    //上上次排名
    private int lastLastRank;

    //分数
    private int score;

    @ManyToOne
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

    public int getLastRank() {
        return lastRank;
    }

    public void setLastRank(int lastRank) {
        this.lastRank = lastRank;
    }

    public int getLastLastRank() {
        return lastLastRank;
    }

    public void setLastLastRank(int lastLastRank) {
        this.lastLastRank = lastLastRank;
    }

    public int getScore() {
        return score;
    }

    public void setScore(int score) {
        this.score = score;
    }
}
