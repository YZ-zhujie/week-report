package com.mengyunzhi.weekReport.startUp;

import com.mengyunzhi.weekReport.config.MvcSecurityConfig;
import com.mengyunzhi.weekReport.entity.Role;
import com.mengyunzhi.weekReport.entity.User;
import com.mengyunzhi.weekReport.repository.RoleRepository;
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
    private final RoleRepository roleRepository;

    public InitData(UserRepository userRepository, RoleRepository roleRepository) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
    }

    @Override
    public void onApplicationEvent(ContextRefreshedEvent contextRefreshedEvent) {
        if (userRepository.count() == 0) {
            Role admin = new Role();
            admin.setName(Role.ROLE_ADMIN);
            admin.setWeight(Role.WEIGHT_ADMIN);
            admin = roleRepository.save(admin);

            Role oldUser = new Role();
            oldUser.setName(Role.ROLE_OLD_USER);
            oldUser.setWeight(Role.WEIGHT_OLD_USER);
            oldUser = roleRepository.save(oldUser);

            Role newUser = new Role();
            newUser.setName(Role.ROLE_USER);
            newUser.setWeight(Role.WEIGHT_USER);
            roleRepository.save(newUser);

            User user = new User();
            user.setUsername("13920618851");
            user.setContactPhone("13920618851");
            user.setPassword("yunzhi");
            user.setName("吴天");
            user.setStatus(true);
            user.setRole(admin);
            userRepository.save(user);

            /**
             * 老成员
             */
            User user1 = new User();
            user1.setUsername("13927029761");
            user1.setName("王杨新");
            user1.setContactPhone("13927029761");
            user1.setPassword("yunzhi");
            user1.setStatus(true);
            user1.setRole(oldUser);
            userRepository.save(user1);

            /**
             * 新成员
             */
            User user2 = new User();
            user2.setUsername("13900000000");
            user2.setContactPhone("13900000000");
            user2.setPassword("yunzhi");
            user2.setName("张制胜");
            user2.setStatus(true);
            user2.setRole(newUser);
            userRepository.save(user2);
        }
    }

    @Override
    public int getOrder() {
        return InitData.order;
    }
}
