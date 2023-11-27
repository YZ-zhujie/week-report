package com.mengyunzhi.weekReport.entity;

import javax.persistence.Entity;

@Entity
public class Role extends BaseEntity<Long> {
    // 管理员
    public static String ROLE_ADMIN = "role_admin";
    // 新成员
    public static String ROLE_USER = "role_user";
    // 老成员
    public static String ROLE_OLD_USER = "role_old_user";

    private String name = ROLE_OLD_USER;

    private Integer weight = 0;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Integer getWeight() {
        return weight;
    }

    public void setWeight(Integer weight) {
        this.weight = weight;
    }
}
