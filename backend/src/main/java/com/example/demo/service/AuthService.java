package com.example.demo.service;

import com.example.demo.entity.SystemAccount;
import com.example.demo.entity.SystemAccount.DomainRole;
import com.example.demo.repository.SystemAccountRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Optional;

@Service
public class AuthService {

    private final SystemAccountRepository accountRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(SystemAccountRepository accountRepository, PasswordEncoder passwordEncoder) {
        this.accountRepository = accountRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public SystemAccount register(String username, String email, String password, DomainRole role) {
        if (accountRepository.findByUsername(username).isPresent()) {
            throw new RuntimeException("Username already exists");
        }
        
        String encodedPassword = passwordEncoder.encode(password);
        
        SystemAccount account = new SystemAccount();
        account.setUsername(username);
        account.setEmail(email);
        account.setPasswordHash(encodedPassword);
        account.setDomainRole(role);
        
        return accountRepository.save(account);
    }

    @Transactional(readOnly = true)
    public Optional<SystemAccount> login(String username, String password) {
        return accountRepository.findByUsername(username)
                .filter(account -> passwordEncoder.matches(password, account.getPasswordHash()));
    }
}
