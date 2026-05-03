package com.aspirelearn.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.aspirelearn.model.User;
import com.aspirelearn.service.AuthService;
import com.aspirelearn.service.OtpService;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;
    private final OtpService otpService;

    public AuthController(AuthService authService, OtpService otpService) {
        this.authService = authService;
        this.otpService = otpService;
    }

    // REGISTER USER
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        try {
            String name = body.get("name");
            String email = body.get("email");

            if (name == null || name.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Name is required");
            }

            if (email == null || email.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email is required");
            }

            email = email.trim().toLowerCase();

            System.out.println("REGISTER EMAIL => [" + email + "]");

            User user = authService.register(name, email);

            return ResponseEntity.ok(user);

        } catch (Exception e) {
            System.out.println("REGISTER ERROR: " + e.getMessage());
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // =========================
    // SEND OTP (FIXED)
    // =========================
    @PostMapping("/send-otp")
    public ResponseEntity<?> sendOtp(@RequestBody Map<String, String> body) {
        try {
            String email = body.get("email");

            if (email == null || email.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email is required");
            }

            email = email.trim().toLowerCase();

            System.out.println("📩 SEND OTP EMAIL => [" + email + "]");

            //FIX: use exists() instead of login()
            if (!authService.exists(email)) {
                return ResponseEntity.badRequest().body("User not registered");
            }

            otpService.sendOtp(email);

            return ResponseEntity.ok("OTP sent successfully");

        } catch (Exception e) {
            System.out.println(" SEND OTP ERROR: " + e.getMessage());
            return ResponseEntity.badRequest().body("Failed to send OTP");
        }
    }

    //VERIFY OTP
    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody Map<String, String> body) {
        try {
            String email = body.get("email");
            String otp = body.get("otp");

            if (email == null || email.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Email is required");
            }

            if (otp == null || otp.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("OTP is required");
            }

            email = email.trim().toLowerCase();

            System.out.println("VERIFY OTP EMAIL => [" + email + "]");

            //Verify OTP
            otpService.verifyOtp(email, otp);

            //Login user after OTP
            User user = authService.login(email);

            return ResponseEntity.ok(user);

        } catch (Exception e) {
            System.out.println("OTP ERROR: " + e.getMessage());
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}