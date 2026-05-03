package com.aspirelearn.service;

import org.springframework.stereotype.Service;

import com.aspirelearn.model.Otp;
import com.aspirelearn.repository.OtpRepository;

import java.util.Random;

@Service
public class OtpService {

    private final OtpRepository repo;
    private final EmailService emailService;

    public OtpService(OtpRepository repo, EmailService emailService) {
        this.repo = repo;
        this.emailService = emailService;
    }

    //  SEND OTP
    public void sendOtp(String email) {

        email = normalizeEmail(email);

        if (email == null || email.isEmpty()) {
            throw new RuntimeException("Email is required");
        }

        String otp = generateOtp();
        long expiry = System.currentTimeMillis() + (5 * 60 * 1000); // 5 min

        //  Delete old OTP safely
        safeDelete(email);

        //  Save new OTP
        Otp otpObj = new Otp(email, otp, expiry);
        repo.save(otpObj);

        // Send OTP email
        emailService.sendOtp(email, otp);

        System.out.println("📩 OTP SENT → Email: " + email + " | OTP: " + otp);
    }

    // =========================
    // VERIFY OTP
    // =========================
    public void verifyOtp(String email, String otp) {

        email = normalizeEmail(email);

        if (email == null || email.isEmpty()) {
            throw new RuntimeException("Email is required");
        }

        if (otp == null || otp.trim().isEmpty()) {
            throw new RuntimeException("OTP is required");
        }

        otp = otp.trim();

        // Find OTP
        Otp saved = repo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("OTP not found"));

        System.out.println("🔍 Stored OTP: " + saved.getOtp());
        System.out.println("🔍 Entered OTP: " + otp);

        //  Expiry check
        if (System.currentTimeMillis() > saved.getExpiryTime()) {
            safeDelete(email);
            throw new RuntimeException("OTP expired");
        }

        //  Wrong OTP
        if (!saved.getOtp().equals(otp)) {
            throw new RuntimeException("Invalid OTP");
        }

        // Success → delete safely
        safeDelete(email);

        System.out.println(" OTP VERIFIED for: " + email);
    }

    // SAFE DELETE METHOD
    private void safeDelete(String email) {
        try {
            repo.deleteByEmail(email);
        } catch (Exception e) {
            System.out.println("⚠️ OTP delete failed (ignored): " + e.getMessage());
        }
    }

    //HELPER METHODS
    private String generateOtp() {
        return String.valueOf(100000 + new Random().nextInt(900000));
    }

    private String normalizeEmail(String email) {
        return email == null ? null : email.trim().toLowerCase();
    }
}