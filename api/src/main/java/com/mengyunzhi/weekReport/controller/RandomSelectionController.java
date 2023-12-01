package com.mengyunzhi.weekReport.controller;

import com.mengyunzhi.weekReport.entity.RandomSelection;
import com.mengyunzhi.weekReport.service.RandomSelectionService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.SortDefault;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("randomSelection")
public class RandomSelectionController {

    private final RandomSelectionService randomSelectionService;

    public RandomSelectionController(RandomSelectionService randomSelectionService) {
        this.randomSelectionService = randomSelectionService;
    }

    @GetMapping("page")
    public Page<RandomSelection> pageAll(@SortDefault.SortDefaults(@SortDefault(sort = "id", direction = Sort.Direction.DESC)) Pageable pageable) {
        return this.randomSelectionService.getAll(pageable);
    }
}
