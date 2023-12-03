package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.entity.Rank;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface RankService {
    Page<Rank> getAll(String name, Pageable pageable);

    Rank getById(Long id);
}
