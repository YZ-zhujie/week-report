package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.dto.ContextDto;
import com.mengyunzhi.weekReport.entity.Context;
import com.mengyunzhi.weekReport.repository.ContextRepository;
import org.springframework.stereotype.Service;

import javax.persistence.EntityNotFoundException;

@Service
public class ContextServiceImpl implements ContextService {
    private final ContextRepository contextRepository;

    public ContextServiceImpl(ContextRepository contextRepository) {
        this.contextRepository = contextRepository;
    }

    @Override
    public Context update(Long id, ContextDto.Update update) {
        Context context = this.getById(id);
        context.setFinishStatus(update.getFinishStatus());
        context.setLastStudyPlan(update.getLastStudyPlan());
        context.setNextStudyPlan(update.getNextStudyPlan());
        context.setAttend(update.getAttend());
        return this.contextRepository.save(context);
    }

    @Override
    public Context getById(Long id) {
        return this.contextRepository.findById(id).orElseThrow(EntityNotFoundException::new);
    }
}
