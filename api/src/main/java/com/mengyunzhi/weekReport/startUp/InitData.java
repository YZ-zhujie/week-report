package com.mengyunzhi.weekReport.startUp;

import com.mengyunzhi.weekReport.config.MvcSecurityConfig;
import com.mengyunzhi.weekReport.entity.User;
import com.mengyunzhi.weekReport.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationListener;
import org.springframework.context.event.ContextRefreshedEvent;
import org.springframework.core.Ordered;
import org.springframework.stereotype.Component;

@Component
public class InitData implements ApplicationListener<ContextRefreshedEvent>, Ordered {
    private static final Logger logger = LoggerFactory.getLogger(InitData.class);

    private static int order = MvcSecurityConfig.order + 1;
    private final UserRepository userRepository;

    public InitData(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public void onApplicationEvent(ContextRefreshedEvent contextRefreshedEvent) {
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setUsername("13920618851");
            admin.setPassword("yunzhi");
            admin.setRole(User.ROLE_ADMIN);
            userRepository.save(admin);
        }
    }

    @Override
    public int getOrder() {
        return InitData.order;
    }
}
