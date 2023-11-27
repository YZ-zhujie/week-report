package com.mengyunzhi.weekReport;

import com.mengyunzhi.weekReport.repository.SoftDeleteRepositoryFactoryBean;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@EnableJpaRepositories(value = "com.mengyunzhi.weekReport",
repositoryFactoryBeanClass = SoftDeleteRepositoryFactoryBean.class)
public class WeekReportApplication {

    public static void main(String[] args) {
        SpringApplication.run(WeekReportApplication.class, args);
    }
}
