package com.example.demo.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.SystemAccount;

@Repository
public interface SystemAccountRepository extends JpaRepository<SystemAccount,Long> {
    Optional<SystemAccount> findByUsername(String username);

    boolean existByUsername(String username);
    List<SystemAccount> findByRole(String role);
    List<SystemAccount> findByStatus(String status);
    
}
