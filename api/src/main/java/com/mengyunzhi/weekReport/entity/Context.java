package com.mengyunzhi.weekReport.entity;

import org.hibernate.annotations.SQLDelete;

import javax.persistence.Entity;
import javax.persistence.OneToOne;

@Entity
@SQLDelete(sql = "update `context` set deleted = 1, delete_at = UNIX_TIMESTAMP() where id = ?")
public class Context extends BaseEntity<Long> {

    /*汇报内容的所属者*/
    @OneToOne
    private User user;
    /*上周的学习计划*/
    private String lastStudyPlan;
    /*下周的学习计划*/
    private String nextStudyPlan;
    /*上周学习情况的完成情况*/
    private Integer finishStatus;
    /*是否选中需要参与本周汇报*/
    private Boolean random;
    /*考勤*/
    private Boolean isAttend;

    private Integer lastRank;

    public Integer getLastRank() {
        return lastRank;
    }

    public void setLastRank(Integer lastRank) {
        this.lastRank = lastRank;
    }

    /*排名*/
    private Integer rank;

    /* 得分*/
    private Long score = 0L;

    public Integer getRank() {
        return rank;
    }

    public void setRank(Integer rank) {
        this.rank = rank;
    }

    public Long getScore() {
        return score;
    }

    public void setScore(Long score) {
        this.score = score;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getLastStudyPlan() {
        return lastStudyPlan;
    }

    public void setLastStudyPlan(String lastStudyPlan) {
        this.lastStudyPlan = lastStudyPlan;
    }

    public String getNextStudyPlan() {
        return nextStudyPlan;
    }

    public void setNextStudyPlan(String nextStudyPlan) {
        this.nextStudyPlan = nextStudyPlan;
    }

    public Integer getFinishStatus() {
        return finishStatus;
    }

    public void setFinishStatus(Integer finishStatus) {
        this.finishStatus = finishStatus;
    }

    public Boolean getRandom() {
        return random;
    }

    public void setRandom(Boolean random) {
        this.random = random;
    }

    public Boolean getAttend() {
        return isAttend;
    }

    public void setAttend(Boolean attend) {
        isAttend = attend;
    }


}
