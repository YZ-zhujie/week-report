package com.mengyunzhi.weekReport.entity;

import org.hibernate.annotations.SQLDelete;

import javax.persistence.Entity;

@Entity
@SQLDelete(sql = "update `role` set deleted = 1, delete_at = UNIX_TIMESTAMP() where id = ?")
public class Role extends BaseEntity<Long> {
    // 管理员
    public static String ROLE_ADMIN = "role_admin";
    // 新成员
    public static String ROLE_USER = "role_user";
    // 老成员
    public static String ROLE_OLD_USER = "role_old_user";

    public static Integer WEIGHT_ADMIN = 5;

    public static Integer WEIGHT_OLD_USER = 3;

    public static Integer WEIGHT_USER = 2;


    private String name = ROLE_OLD_USER;

    private Integer weight = WEIGHT_USER;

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
