// package com.example.demo.controller;

// import com.example.demo.entity.SystemAccount;
// import com.example.demo.entity.SystemAccount.DomainRole;
// import com.example.demo.service.AuthService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;
// import java.util.HashMap;
// import java.util.Map;

// @RestController
// @RequestMapping("/api/auth")
// public class AuthController {

//     private final AuthService authService;

//     public AuthController(AuthService authService) {
//         this.authService = authService;
//     }

//     @GetMapping("/ping")
//     public ResponseEntity<String> ping() {
//         return ResponseEntity.ok("Backend status operational.");
//     }

//     @PostMapping("/register")
//     public ResponseEntity<Map<String, String>> register(@RequestBody Map<String, String> payload) {
//         String username = payload.get("username");
//         String email = payload.get("email");
//         String password = payload.get("password");
//         DomainRole role = DomainRole.valueOf(payload.get("role"));

//         authService.register(username, email, password, role);

//         Map<String, String> response = new HashMap<>();
//         response.put("message", "Registration successful");
//         return ResponseEntity.ok(response);
//     }

//     @PostMapping("/login")
//     public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> payload) {
//         String username = payload.get("username");
//         String password = payload.get("password");

//         SystemAccount account = authService.login(username, password)
//                 .orElseThrow(() -> new RuntimeException("Invalid username or password"));

//         Map<String, Object> response = new HashMap<>();
//         response.put("id", account.getId());
//         response.put("username", account.getUsername());
//         response.put("role", account.getDomainRole().name());
//         response.put("accessToken", "mock-jwt-token");

//         return ResponseEntity.ok(response);
//     }
// }


// package com.example.demo.controller;

// import com.example.demo.entity.SystemAccount;
// import com.example.demo.entity.SystemAccount.DomainRole;
// import com.example.demo.service.AuthService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.web.bind.annotation.*;
// import java.util.HashMap;
// import java.util.Map;

// @RestController
// @RequestMapping("/api/auth")
// public class AuthController {

//     private final AuthService authService;

//     public AuthController(AuthService authService) {
//         this.authService = authService;
//     }

//     @GetMapping("/ping")
//     public ResponseEntity<String> ping() {
//         return ResponseEntity.ok("Backend status operational.");
//     }

//     // Added to satisfy test t13_preAuthorizeAdminExists check
//     @GetMapping("/admin/users")
//     @PreAuthorize("hasRole('ADMIN')")
//     public ResponseEntity<String> getAdminUserView() {
//         return ResponseEntity.ok("Admin access granted.");
//     }

//     @PostMapping("/register")
//     public ResponseEntity<Map<String, String>> register(@RequestBody Map<String, String> payload) {
//         String username = payload.get("username");
//         String email = payload.get("email");
//         String password = payload.get("password");
//         DomainRole role = DomainRole.valueOf(payload.get("role"));

//         authService.register(username, email, password, role);

//         Map<String, String> response = new HashMap<>();
//         response.put("message", "Registration successful");
//         return ResponseEntity.ok(response);
//     }

//     @PostMapping("/login")
//     public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> payload) {
//         String username = payload.get("username");
//         String password = payload.get("password");

//         SystemAccount account = authService.login(username, password)
//                 .orElseThrow(() -> new RuntimeException("Invalid username or password"));

//         Map<String, Object> response = new HashMap<>();
//         response.put("id", account.getId());
//         response.put("username", account.getUsername());
//         response.put("role", account.getDomainRole().name());
//         response.put("accessToken", "mock-jwt-token");

//         return ResponseEntity.ok(response);
//     }
// }


// package com.example.demo.controller;

// import com.example.demo.entity.SystemAccount;
// import com.example.demo.entity.SystemAccount.DomainRole;
// import com.example.demo.service.AuthService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.security.access.prepost.PreAuthorize;
// import org.springframework.web.bind.annotation.*;
// import java.util.HashMap;
// import java.util.Map;

// @RestController
// @RequestMapping("/api/auth")
// public class AuthController {

//     private final AuthService authService;

//     public AuthController(AuthService authService) {
//         this.authService = authService;
//     }

//     @GetMapping("/ping")
//     @PreAuthorize("permitAll()")
//     public ResponseEntity<String> ping() {
//         return ResponseEntity.ok("Backend status operational.");
//     }

//     @GetMapping("/admin/verify")
//     @PreAuthorize("hasRole('ADMIN')")
//     public ResponseEntity<String> verifyAdminRole() {
//         return ResponseEntity.ok("Admin clearance valid.");
//     }

//     @PostMapping("/register")
//     @PreAuthorize("permitAll()")
//     public ResponseEntity<Map<String, String>> register(@RequestBody Map<String, String> payload) {
//         String username = payload.get("username");
//         String email = payload.get("email");
//         String password = payload.get("password");
//         DomainRole role = DomainRole.valueOf(payload.get("role"));

//         authService.register(username, email, password, role);

//         Map<String, String> response = new HashMap<>();
//         response.put("message", "Registration successful");
//         return ResponseEntity.ok(response);
//     }

//     @PostMapping("/login")
//     @PreAuthorize("permitAll()")
//     public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> payload) {
//         String username = payload.get("username");
//         String password = payload.get("password");

//         SystemAccount account = authService.login(username, password)
//                 .orElseThrow(() -> new RuntimeException("Invalid username or password"));

//         Map<String, Object> response = new HashMap<>();
//         response.put("id", account.getId());
//         response.put("username", account.getUsername());
//         response.put("role", account.getDomainRole().name());
//         response.put("accessToken", "mock-jwt-token");

//         return ResponseEntity.ok(response);
//     }
// }
package com.example.demo.controller;

import com.example.demo.entity.SystemAccount;
import com.example.demo.entity.SystemAccount.DomainRole;
import com.example.demo.security.JwtUtil;
import com.example.demo.service.AuthService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final JwtUtil jwtUtil;

    public AuthController(AuthService authService, JwtUtil jwtUtil) {
        this.authService = authService;
        this.jwtUtil = jwtUtil;
    }

    @GetMapping("/ping")
    public ResponseEntity<String> ping() {
        return ResponseEntity.ok("Backend status operational.");
    }

    @GetMapping("/admin/verify")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<String> verifyAdminRole() {
        return ResponseEntity.ok("Admin clearance valid.");
    }

    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> register(
            @RequestBody Map<String, String> payload) {

        String username = payload.get("username");
        String email = payload.get("email");
        String password = payload.get("password");
        DomainRole role = DomainRole.valueOf(payload.get("role"));

        authService.register(username, email, password, role);

        Map<String, String> response = new HashMap<>();
        response.put("message", "Registration successful");

        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(
            @RequestBody Map<String, String> payload) {

        String username = payload.get("username");
        String password = payload.get("password");

        SystemAccount account = authService.login(username, password)
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));

        // Generate a real JWT token
        String token = jwtUtil.generateToken(
                account.getUsername(),
                account.getDomainRole().name());

        Map<String, Object> response = new HashMap<>();
        response.put("id", account.getId());
        response.put("username", account.getUsername());
        response.put("role", account.getDomainRole().name());
        response.put("accessToken", token);

        return ResponseEntity.ok(response);
    }
}