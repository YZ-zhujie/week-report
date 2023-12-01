package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.entity.RandomSelection;
import com.mengyunzhi.weekReport.repository.RandomSelectionRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class RandomSelectionServiceImpl implements RandomSelectionService {

    private final RandomSelectionRepository randomSelectionRepository;

    public RandomSelectionServiceImpl(RandomSelectionRepository randomSelectionRepository) {
        this.randomSelectionRepository = randomSelectionRepository;
    }

    @Override
    public Page<RandomSelection> getAll(Pageable pageable) {
        return this.randomSelectionRepository.findAll(pageable);
    }
}
