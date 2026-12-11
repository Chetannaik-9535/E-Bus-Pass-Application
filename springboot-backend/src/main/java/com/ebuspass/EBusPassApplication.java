package com.ebuspass;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

/**
 * Main Entry Point for the Bengaluru Digital E-Bus Pass Spring Boot Backend.
 */
@SpringBootApplication
public class EBusPassApplication {

    public static void main(String[] args) {
        SpringApplication.run(EBusPassApplication.class, args);
    }

    /**
     * Prints helpful database inspection endpoints and MySQL queries when the server starts.
     */
    @Bean
    public CommandLineRunner logDatabaseInspectionTips() {
        return args -> {
            System.out.println("\n======================================================================");
            System.out.println("  Bengaluru Digital E-Bus Pass Backend Started on http://localhost:8080");
            System.out.println("  Inspect Users JSON  : GET http://localhost:8080/api/admin/users");
            System.out.println("  Inspect Passes JSON : GET http://localhost:8080/api/admin/passes");
            System.out.println("  MySQL Database      : ebuspass_db");
            System.out.println("  MySQL Tables        : users, pass_categories, bus_passes, payments, feedback, contact_messages");
            System.out.println("  Sample MySQL Query  : SELECT id, full_name, email, login_count, last_login_at FROM users;");
            System.out.println("  Sample Pass Query   : SELECT pass_number, applicant_name, total_fare, payment_status FROM bus_passes;");
            System.out.println("======================================================================\n");
        };
    }
}
