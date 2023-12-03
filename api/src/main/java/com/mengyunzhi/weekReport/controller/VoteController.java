package com.mengyunzhi.weekReport.controller;

import com.mengyunzhi.weekReport.entity.Vote;
import com.mengyunzhi.weekReport.service.VoteService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.SortDefault;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("vote")
public class VoteController {
    private final VoteService voteService;

    public VoteController(VoteService voteService) {
        this.voteService = voteService;
    }


    @GetMapping("page")
    Page<Vote> page(@SortDefault.SortDefaults(@SortDefault(sort = "id", direction = Sort.Direction.DESC))
                    Pageable pageable, @RequestParam(defaultValue = "") String name) {
        return this.voteService.page(name, pageable);
    }
}
