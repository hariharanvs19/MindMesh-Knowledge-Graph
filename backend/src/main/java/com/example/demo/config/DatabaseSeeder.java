package com.example.demo.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.demo.entity.SystemAccount;
import com.example.demo.entity.SystemAccount.DomainRole;
import com.example.demo.repository.SystemAccountRepository;

@Configuration
public class DatabaseSeeder {

    @Bean
    CommandLineRunner seedDatabase(
            SystemAccountRepository repository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            if (repository.count() == 0) {

                SystemAccount admin = new SystemAccount();

                admin.setUsername("admin");
                admin.setEmail("admin@example.com");
                admin.setPasswordHash(
                        passwordEncoder.encode("admin123"));
                admin.setDomainRole(
                        DomainRole.KNOWLEDGE_ARCHITECT);

                repository.save(admin);

                SystemAccount researcher = new SystemAccount();

                researcher.setUsername("researcher");
                researcher.setEmail("researcher@example.com");
                researcher.setPasswordHash(
                        passwordEncoder.encode("research123"));
                researcher.setDomainRole(
                        DomainRole.RESEARCH_STRATEGIST);

                repository.save(researcher);

                System.out.println("======================================");
                System.out.println("Sample Accounts Seeded Successfully");
                System.out.println("======================================");
            }

        };
    }

}