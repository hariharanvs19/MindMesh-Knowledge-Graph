package com.example.demo.config;

import com.example.demo.entity.SystemAccount;
import com.example.demo.entity.SystemAccount.DomainRole;
import com.example.demo.repository.SystemAccountRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final SystemAccountRepository accountRepository;
    private final PasswordEncoder passwordEncoder;

    public DatabaseSeeder(SystemAccountRepository accountRepository, PasswordEncoder passwordEncoder) {
        this.accountRepository = accountRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        // Automatically triggers bootstrapping routines when stores evaluate to zero count records
        if (accountRepository.count() == 0) {
            System.out.println(">>> Repository data store empty. Seeding initial system accounts...");

            // 1. Seed a Research Strategist Account
            SystemAccount strategist = new SystemAccount();
            strategist.setUsername("jane_doe");
            strategist.setEmail("jane@mindmesh.com");
            strategist.setPasswordHash(passwordEncoder.encode("securePassword"));
            strategist.setDomainRole(DomainRole.RESEARCH_STRATEGIST);
            accountRepository.save(strategist);

            // 2. Seed a View Analyst Account
            SystemAccount analyst = new SystemAccount();
            analyst.setUsername("john_analyst");
            analyst.setEmail("john@mindmesh.com");
            analyst.setPasswordHash(passwordEncoder.encode("viewPassword123"));
            analyst.setDomainRole(DomainRole.VIEW_ANALYST);
            accountRepository.save(analyst);

            System.out.println(">>> Metadata bootstrap successful! Default user records securely created.");
        } else {
            System.out.println(">>> Database account stores contain existing persistence states. Skipping seeding sequence.");
        }
    }
}
