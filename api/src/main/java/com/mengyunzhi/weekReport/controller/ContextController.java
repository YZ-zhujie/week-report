package com.mengyunzhi.weekReport.controller;

import com.mengyunzhi.weekReport.dto.ContextDto;
import com.mengyunzhi.weekReport.entity.Context;
import com.mengyunzhi.weekReport.service.ContextService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("context")
public class ContextController {
    private final ContextService contextService;

    public ContextController(ContextService contextService) {
        this.contextService = contextService;
    }

    @PutMapping("{id}")
    public Context update(@PathVariable Long id, @RequestBody ContextDto.Update update) {
        return this.contextService.update(id, update);
    }

    @GetMapping("{id}")
    public Context getById(@PathVariable Long id) {
        return this.contextService.getById(id);
    }

    @PutMapping("changeAttendState/{id}")
    public boolean changeAttendState(@PathVariable Long id) {
        return this.contextService.changeAttendState(id);
    }
}
