package com.example.demo.service;

import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.entity.SystemAccount;
import com.example.demo.entity.SystemAccount.DomainRole;
import com.example.demo.repository.SystemAccountRepository;

@Service
public class AuthService {

    private final SystemAccountRepository systemAccountRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(SystemAccountRepository systemAccountRepository,
                       PasswordEncoder passwordEncoder) {
        this.systemAccountRepository = systemAccountRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Register a new user
    public SystemAccount register(String username,
                                  String email,
                                  String password,
                                  DomainRole role) {

        if (systemAccountRepository.findByUsername(username).isPresent()) {
            throw new RuntimeException("Username already exists");
        }

        SystemAccount account = new SystemAccount();
        account.setUsername(username);
        account.setEmail(email);
        account.setPasswordHash(passwordEncoder.encode(password));
        account.setDomainRole(role);

        return systemAccountRepository.save(account);
    }

    // Login
    public Optional<SystemAccount> login(String username,
                                         String password) {

        Optional<SystemAccount> account =
                systemAccountRepository.findByUsername(username);

        if (account.isPresent()) {

            if (passwordEncoder.matches(password,
                    account.get().getPasswordHash())) {

                return account;
            }
        }

        return Optional.empty();
    }

}