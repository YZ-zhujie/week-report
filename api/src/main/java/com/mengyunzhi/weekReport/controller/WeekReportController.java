package com.mengyunzhi.weekReport.controller;

import com.fasterxml.jackson.annotation.JsonView;
import com.mengyunzhi.weekReport.dto.ContextDto;
import com.mengyunzhi.weekReport.dto.VoteDto;
import com.mengyunzhi.weekReport.dto.WeekReportDto;
import com.mengyunzhi.weekReport.entity.Context;
import com.mengyunzhi.weekReport.entity.User;
import com.mengyunzhi.weekReport.entity.WeekReport;
import com.mengyunzhi.weekReport.model.WeekReportModel;
import com.mengyunzhi.weekReport.service.WeekReportService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.SortDefault;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * @author kexiaobin
 */
@RestController
@RequestMapping("weekReport")
public class WeekReportController {

    private final WeekReportService weekReportService;

    public WeekReportController(WeekReportService weekReportService) {
        this.weekReportService = weekReportService;
    }

    @GetMapping("page")
    @JsonView(PageJsonView.class)
    public Page<WeekReport> pageAll(@RequestParam(defaultValue = "") String name,
            @SortDefault.SortDefaults(@SortDefault(sort = "id", direction = Sort.Direction.DESC))
                                 Pageable pageable) {
        return this.weekReportService.getAll(name, pageable);
    }

    @GetMapping("getContexts/{id}")
    public List<Context> getWeekReportContextsById(@PathVariable Long id) {
        return this.weekReportService.getWeekReportContextsById(id);
    }

    @GetMapping("getContextUsers/{id}")
    public List<User> getContextUsersById(@PathVariable Long id) {
        return this.weekReportService.getContextUsers(id);
    }

    @PutMapping("contexts/{id}")
    public List<Context> updateContexts(@PathVariable Long id, @RequestBody ContextDto.UpdateContext updateContext) {
        return this.weekReportService.updateContext(id, updateContext.getContextUserIds());
    }

    @PutMapping("vote/{id}")
    public Boolean updateVote(@PathVariable Long id, @RequestBody VoteDto.UpdateVote updateVote) {
         return this.weekReportService.updateVote(id, updateVote);
    }

    @GetMapping("createRanking/{id}")
    public Boolean createRanking(@PathVariable Long id) {
        return this.weekReportService.createRanking(id);
    }

    @PostMapping
    public WeekReport save(@RequestBody WeekReportModel weekReportModel) {
        return this.weekReportService.save(weekReportModel);
    }

    @PutMapping("{id}")
    public WeekReport update(@PathVariable Long id, @RequestBody WeekReportDto.UpdateRequest updateRequest) {
        return this.weekReportService.update(id, updateRequest);
    }

    @DeleteMapping("{id}")
    public void delete(@PathVariable Long id) {
        this.weekReportService.delete(id);
    }

    @GetMapping("{id}")
    public WeekReport getById(@PathVariable Long id) {
        return this.weekReportService.getById(id);
    }

    interface PageJsonView extends WeekReport.CreateUserJsonView {}
}
