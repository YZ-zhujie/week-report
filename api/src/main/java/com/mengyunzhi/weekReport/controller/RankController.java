package com.mengyunzhi.weekReport.controller;

import com.fasterxml.jackson.annotation.JsonView;
import com.mengyunzhi.weekReport.entity.Detail;
import com.mengyunzhi.weekReport.entity.Rank;
import com.mengyunzhi.weekReport.service.RankService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.SortDefault;
import org.springframework.web.bind.annotation.*;

import java.util.*;

import javax.persistence.EntityNotFoundException;

@RestController
@RequestMapping("rank")
public class RankController {

    private final RankService rankService;

    public RankController(RankService rankService) {
        this.rankService = rankService;
    }

    @GetMapping("page")
    @JsonView(WeekReportController.PageJsonView.class)
    public Page<Rank> pageAll(@RequestParam(defaultValue = "") String name,
                              @SortDefault.SortDefaults(@SortDefault(sort = "id", direction = Sort.Direction.DESC))
                                    Pageable pageable) {
        return this.rankService.getAll(name, pageable);
    }

    @GetMapping("top1Rank")
    public Rank getTop1Rank() {
        return this.rankService.getTop1Rank();
    }

    @GetMapping("{id}")
    public Rank getById(@PathVariable Long id) {
        return this.rankService.getById(id);
    }

    @GetMapping("getByRankDetail/{id}")
    public List<Detail> getByRankDetail(@PathVariable Long id) {
        return this.rankService.getByRankDetail(id);
    }
}
