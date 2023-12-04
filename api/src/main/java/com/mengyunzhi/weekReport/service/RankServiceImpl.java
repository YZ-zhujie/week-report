package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.entity.Rank;
import com.mengyunzhi.weekReport.repository.RankRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import javax.persistence.EntityNotFoundException;

@Service
public class RankServiceImpl implements RankService {
    private final RankRepository rankRepository;

    public RankServiceImpl(RankRepository rankRepository) {
        this.rankRepository = rankRepository;
    }

    @Override
    public Page<Rank> getAll(String name, Pageable pageable) {
        return this.rankRepository.findAll(pageable);
    }

    @Override
    public Rank getById(Long id) {
        return this.rankRepository.findById(id).orElseThrow(EntityNotFoundException::new);
    }
}
