package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.entity.Detail;
import com.mengyunzhi.weekReport.entity.Rank;
import com.mengyunzhi.weekReport.repository.RankRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import javax.persistence.EntityNotFoundException;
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

        System.out.println();
        return this.rankRepository.findAll(pageable);
    }

    @Override
    public Rank getById(Long id) {
        return this.rankRepository.findById(id).orElseThrow(EntityNotFoundException::new);
    }

    @Override
    public List<Detail> getByRankDetail(Long id) {


        try {
            return rankRepository.findById(id)
                    .orElseThrow(EntityNotFoundException::new)
                    .getDetail()
                    .stream()
                    .sorted(Comparator.comparingInt(Detail::getRank))
                    .collect(Collectors.toList());
        } catch (EntityNotFoundException e) {
            throw new RuntimeException("当前总排名不存在，请检查是否有逻辑错误");
        }
    }

    @Override
    public Rank getTop1Rank() {
         List<Rank> top3Ranks = this.rankRepository.findTop3ByOrderByIdDesc();
        //获取到最近一次排名的数据
        if (top3Ranks != null) {
            Rank rank = top3Ranks.get(0);
            return  rank;
        }
        return null;
    }
}
