package com.example.demo.config;

import java.sql.Connection;

import javax.sql.DataSource;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DatabaseCheckConfig {

    @Bean
    CommandLineRunner databaseConnectionCheck(DataSource dataSource) {

        return args -> {

            try (Connection connection = dataSource.getConnection()) {

                System.out.println("======================================");
                System.out.println("Database Connected Successfully");
                System.out.println("URL : " + connection.getMetaData().getURL());
                System.out.println("Database : "
                        + connection.getCatalog());
                System.out.println("======================================");

            } catch (Exception e) {

                System.out.println("======================================");
                System.out.println("Database Connection Failed");
                System.out.println(e.getMessage());
                System.out.println("======================================");
            }

        };
    }

}