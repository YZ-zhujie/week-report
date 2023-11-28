package com.mengyunzhi.weekReport.entity;

import com.fasterxml.jackson.annotation.JsonView;
import io.swagger.annotations.ApiModelProperty;
import lombok.Getter;
import org.hibernate.annotations.SQLDelete;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;

import javax.persistence.*;
import java.util.*;

@Table(
        uniqueConstraints = {
                @UniqueConstraint(columnNames = {"username", "deleteAt"})
        }
)
@Entity
@SQLDelete(sql = "update `user` set deleted = 1, delete_at = UNIX_TIMESTAMP() where id = ?")
public class User extends BaseEntity<Long> implements UserDetails {
    public static String ROLE_ADMIN = "role_admin";
    public static String ROLE_USER = "role_user";

    private String name;

    private String username;

    @JsonView(PasswordJsonView.class)
    private String password;

    @Getter
    private static PasswordEncoder passwordEncoder;

    @ManyToOne
    private Role role;

    @JsonView(ContactPhoneJsonView.class)
    private String contactPhone;

    private Boolean status = true;

    public String getContactPhone() {
        return contactPhone;
    }

    public void setContactPhone(String contactPhone) {
        this.contactPhone = contactPhone;
    }

    public Boolean getStatus() {
        return status;
    }

    public void setStatus(Boolean status) {
        this.status = status;
    }

    public static void setPasswordEncoder(PasswordEncoder passwordEncoder) {
        User.passwordEncoder = passwordEncoder;
    }

    public String getUsername() {
        return username;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        SimpleGrantedAuthority authority = null;

        if (null != this.role) {
            authority = new SimpleGrantedAuthority(this.role.getName());
        }
        return Collections.singleton(authority);
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        if (User.passwordEncoder == null) {
            throw new RuntimeException("未设置User实体的passwordEncoder，请调用set方法设置");
        }
        this.password = User.passwordEncoder.encode(password);
    }

    public Role getRole() {
        return role;
    }

    public String getDirtyContactPhone() {
        if (null == this.contactPhone || "".equals(this.contactPhone)) {
            return "";
        } else {
            return this.contactPhone.replaceAll("(\\d{3})\\d{4}(\\d{3})", "$1****$2");
        }
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    private interface PasswordJsonView {}

    public static interface ContactPhoneJsonView {}
}
