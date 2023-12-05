package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.entity.Detail;
import com.mengyunzhi.weekReport.entity.Rank;
import com.mengyunzhi.weekReport.repository.RankRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import javax.persistence.EntityNotFoundException;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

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

    @Override
    public List<Detail> getByRankDetail(Long id) {
        try {
            List<Detail> details = this.rankRepository.findById(id).orElseThrow(EntityNotFoundException::new).getDetail();

            List<Detail> sortedDetails = details.stream()
                    .sorted(Comparator.comparingInt(Detail::getRank))
                    .collect(Collectors.toList());

            return sortedDetails;
        } catch (EntityNotFoundException e) {
            throw new RuntimeException("当前总排名不存在，请坚持是否逻辑错误");
        }
    }
}
