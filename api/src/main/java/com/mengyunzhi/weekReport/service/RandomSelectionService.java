package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.entity.RandomSelection;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface RandomSelectionService {
    Page<RandomSelection> getAll(Pageable pageable);
}
