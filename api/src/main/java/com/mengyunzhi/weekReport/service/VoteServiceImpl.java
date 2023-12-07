package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.entity.Vote;
import com.mengyunzhi.weekReport.repository.VoteRepository;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;

import org.springframework.data.domain.Pageable;

@Service
public class VoteServiceImpl implements VoteService {
    private final VoteRepository voteRepository;

    public VoteServiceImpl(VoteRepository voteRepository) {
        this.voteRepository = voteRepository;
    }

    @Override
    public Page<Vote> page(String name, Pageable pageable) {
        return this.voteRepository.getAll(name, pageable);
    }

    @Override
    public Page<Vote> getVoteById(Long id, Pageable pageable, String name) {
        return this.voteRepository.getVoteById(id, name, pageable);
    }
}
