package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.entity.User;
import com.mengyunzhi.weekReport.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import javax.persistence.EntityNotFoundException;
import java.util.Optional;

@Service
public class UserServiceImpl implements UserService, UserDetailsService {
    private final UserRepository userRepository;
    private final Logger logger = LoggerFactory.getLogger(this.getClass());

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public User findByUsername(String username) {
        return this.userRepository.findByUsernameAndDeletedIsFalse(username).orElseThrow(EntityNotFoundException::new);
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = this.findByUsername(username);
        logger.info(String.valueOf(user));
        return user;
    }

    public Optional<User> getCurrentLoginUser() {
        logger.debug("初始化用户");
        Object user = null;

        logger.debug("获取认证信息");
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication.isAuthenticated() && authentication != null) {
            try {
                user = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
                if (user instanceof User) {
                    return Optional.of((User) user);
                }
            } catch (Exception e) {
                logger.error("在获取authUser时发生了异常，请确认loadUserByUsername方法返回的类型是否为AuthUser");
                throw e;
            }
        }
        return Optional.empty();
    }

    @Override
    public User getById(Long id) {
        return this.userRepository.findById(id).orElseThrow(EntityNotFoundException::new);
    }

}
