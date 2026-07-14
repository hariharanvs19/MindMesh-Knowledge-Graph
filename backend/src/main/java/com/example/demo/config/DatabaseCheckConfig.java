package com.example.demo.config;

import jakarta.annotation.PostConstruct;
import org.springframework.context.annotation.Configuration;
import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.SQLException;

@Configuration
public class DatabaseCheckConfig {

    private final DataSource dataSource;

    public DatabaseCheckConfig(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @PostConstruct
    public void verifyDatabaseConnection() {
        try (Connection connection = dataSource.getConnection()) {
            System.out.println("=== Database Connection Verified Successfully ===");
            System.out.println("Connected to: " + connection.getMetaData().getURL());
            System.out.println("Driver Version: " + connection.getMetaData().getDriverVersion());
            System.out.println("=================================================");
        } catch (SQLException e) {
            System.err.println("!!! Database Connection Failure During Startup !!!");
            System.err.println("Error details: " + e.getMessage());
        }
    }
}
