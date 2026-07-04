package com.example.demo.service;

import java.util.Optional;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.demo.dto.AuthRequestDto;
import com.example.demo.dto.AuthResponseDto;
import com.example.demo.entity.SystemAccount;
import com.example.demo.repository.SystemAccountRepository;
import com.example.demo.security.JwtUtil;

@Service
public class AuthService {

    private final SystemAccountRepository accountRepository;
    private final JwtUtil jwtUtil;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthService(SystemAccountRepository accountRepository,
                       JwtUtil jwtUtil,
                       BCryptPasswordEncoder passwordEncoder) {

        this.accountRepository = accountRepository;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
    }

    // Register
    public String register(AuthRequestDto request) {

        Optional<SystemAccount> existingUser =
                accountRepository.findByUsername(request.getUsername());

        if (existingUser.isPresent()) {
            throw new RuntimeException("Username already exists");
        }

        SystemAccount account = new SystemAccount();

        account.setUsername(request.getUsername());
        account.setPasswordHash(passwordEncoder.encode(request.getPassword()));

        if (request.getRole() == null || request.getRole().isBlank()) {
            account.setRole("USER");
        } else {
            account.setRole(request.getRole());
        }

        account.setStatus("ACTIVE");

        accountRepository.save(account);

        return "User Registered Successfully";
    }

    // Login
    public AuthResponseDto login(AuthRequestDto request) {

        SystemAccount account = accountRepository
                .findByUsername(request.getUsername())
                .orElseThrow(() ->
                        new RuntimeException("Invalid Username"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                account.getPasswordHash())) {

            throw new RuntimeException("Invalid Password");
        }

        String token = jwtUtil.generateToken(account.getUsername());

        return new AuthResponseDto(
                token,
                account.getUsername(),
                account.getRole());
    }
}