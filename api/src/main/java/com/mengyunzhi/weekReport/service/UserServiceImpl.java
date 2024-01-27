package com.mengyunzhi.weekReport.service;

import com.mengyunzhi.weekReport.dto.UserDto;
import com.mengyunzhi.weekReport.entity.Role;
import com.mengyunzhi.weekReport.entity.User;
import com.mengyunzhi.weekReport.repository.RoleRepository;
import com.mengyunzhi.weekReport.repository.UserRepository;
import net.bytebuddy.utility.RandomString;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.util.Assert;
import org.springframework.util.SocketUtils;

import javax.persistence.EntityNotFoundException;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

@Service
public class UserServiceImpl implements UserService, UserDetailsService {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final Logger logger = LoggerFactory.getLogger(this.getClass());

    public UserServiceImpl(UserRepository userRepository, RoleRepository roleRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public User findByUsername(String username) {
        return this.userRepository.findByUsernameAndStatusIsTrueAndDeletedIsFalse(username).orElseThrow(EntityNotFoundException::new);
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

    @Override
    public User save(UserDto.SaveRequest request) {
        Assert.notNull(request.getName(), "name 不能为空");
        Assert.notNull(request.getContactPhone(), "contactPhone 不能为空");
        Assert.notNull(request.getRole(), "role 不能为空");
        Assert.notNull(request.getUsername(), "username 不能为空");

        User user = new User();
        // 默认密码
        user.setPassword("yunzhi");
        user.setRole(this.roleRepository.findById(request.getRole().getId()).orElseThrow(EntityNotFoundException::new));
        user.setUsername(request.getUsername());
        user.setName(request.getName());
        user.setContactPhone(request.getContactPhone());
        return this.userRepository.save(user);
    }

    @Override
    public User update(Long id, UserDto.UpdateRequest updateRequest) {
        Assert.notNull(updateRequest.getName(), "name 不能为空");
        Assert.notNull(updateRequest.getContactPhone(), "contactPhone 不能为空");
        Assert.notNull(updateRequest.getRole(), "role 不能为空");
        Assert.notNull(updateRequest.getUsername(), "username 不能为空");
        User user = this.getById(id);

        user.setRole(this.roleRepository.findById(updateRequest.getRole().getId()).orElseThrow(EntityNotFoundException::new));
        user.setUsername(updateRequest.getUsername().trim());
        user.setName(updateRequest.getName());
        user.setContactPhone(updateRequest.getContactPhone());
        return this.userRepository.save(user);
    }

    @Override
    public void delete(Long id) {
        this.userRepository.deleteById(id);
    }

    @Override
    public Page<User> page(String name, Pageable pageable) {
        return this.userRepository.getAll(name, pageable);
    }

    @Override
    public String resetPassword(Long id) {
        User user = this.getById(id);
        String password = RandomString.make(6);
        user.setPassword(password);
        this.userRepository.save(user);
        return password;
    }

    @Override
    public Boolean changeState(Long id) {
        User user = this.getById(id);
        Boolean status = user.getStatus();
        user.setStatus(!status);
        return this.userRepository.save(user).getStatus();
    }

    @Override
    public Boolean checkPasswordIsRight(String oldPassword) {
        return !(this.getCurrentLoginUser().isPresent() && this.passwordEncoder.matches(oldPassword.trim(), this.getCurrentLoginUser().get().getPassword()));
    }

    @Override
    public void updatePassword(String oldPassword, String newPassword) {
        this.getCurrentLoginUser().ifPresent(user -> {
            if (this.passwordEncoder.matches(oldPassword.trim(), user.getPassword().trim())) {
                user.setPassword(newPassword.trim());
                User currentUser = this.getById(user.getId());
                currentUser.setPassword(newPassword.trim());
                this.userRepository.save(currentUser);
            }
        });
    }

    @Override
    public String getContactPhone(Long id) {
        return this.getById(id).getContactPhone();
    }

    @Override
    public boolean existsByUsername(String username) {
        return this.userRepository.existsByUsernameAndDeletedIsFalse(username);
    }

    @Override
    public boolean contactPhoneExist(String contactPhone) {
        return this.userRepository.existsByContactPhoneAndDeletedIsFalse(contactPhone);
    }

    @Override
    public void saveAll(List<UserDto.BatchRequest> request) {
        Role role = this.roleRepository.findName().orElse(null);
        request.forEach(r -> {
            User user = new User();
            user.setUsername("0" + r.getUsername().trim());
            user.setPassword("yunzhi");
            user.setName(r.getName().trim());
            user.setStatus(true);
            user.setRole(role);
            user.setContactPhone(r.getContactPhone().trim());
            this.userRepository.save(user);
        });
    }

    @Override
    public List<User> getFrozen() {
        List<User> users = StreamSupport.stream(this.userRepository.findAll().spliterator(), false).collect(Collectors.toList());
        return users.stream().filter(user -> !user.getStatus()).collect(Collectors.toList());
    }
}
