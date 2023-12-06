package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.entity.Vote;
import org.springframework.data.domain.Page;

import org.springframework.data.domain.Pageable;

public interface VoteService {
    Page<Vote> page(String name, Pageable pageable);

    Page<Vote> getVoteById(Long id, Pageable pageable, String name);
}
