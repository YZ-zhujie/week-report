package com.mengyunzhi.weekReport.entity;

import java.io.Serializable;

import com.fasterxml.jackson.annotation.JsonView;
import org.hibernate.annotations.UpdateTimestamp;

import javax.persistence.*;
import java.sql.Timestamp;
import java.util.Objects;

@MappedSuperclass
public class BaseEntity<ID extends Serializable> {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    ID id;

    protected Timestamp createTime = new Timestamp(System.currentTimeMillis());

    @Column(nullable = false)
    @JsonView(BaseEntity.DeleteAtJsonView.class)
    protected Long deleteAt = 0L;

    @Column(nullable = false)
    @JsonView(BaseEntity.DeletedJsonView.class)
    protected Boolean deleted = false;

    @UpdateTimestamp
    protected Timestamp updateTime = new Timestamp(System.currentTimeMillis());

    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }
        if (obj == null || obj.getClass() != getClass()) {
            return false;
        }
        BaseEntity that = (BaseEntity) obj;
        return Objects.equals(id, that.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }

    public interface DeleteAtJsonView {
    }

    public interface DeletedJsonView {
    }

    public ID getId() {
        return id;
    }

    public void setId(ID id) {
        this.id = id;
    }

    public Timestamp getCreateTime() {
        return createTime;
    }

    public void setCreateTime(Timestamp createTime) {
        this.createTime = createTime;
    }

    public Long getDeleteAt() {
        return deleteAt;
    }

    public void setDeleteAt(Long deleteAt) {
        this.deleteAt = deleteAt;
    }

    public Boolean getDeleted() {
        return deleted;
    }

    public void setDeleted(Boolean deleted) {
        this.deleted = deleted;
    }

    public Timestamp getUpdateTime() {
        return updateTime;
    }

    public void setUpdateTime(Timestamp updateTime) {
        this.updateTime = updateTime;
    }
}
