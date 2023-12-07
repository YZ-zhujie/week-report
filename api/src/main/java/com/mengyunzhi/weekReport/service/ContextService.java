package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.dto.ContextDto;
import com.mengyunzhi.weekReport.entity.Context;

public interface ContextService {
    Context update(Long id, ContextDto.Update update);

    Context getById(Long id);

    boolean changeAttendState(Long id);
}
