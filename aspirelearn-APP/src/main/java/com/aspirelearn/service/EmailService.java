package com.aspirelearn.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    //SEND OTP EMAIL
    public void sendOtp(String to, String otp) {

        try {
            SimpleMailMessage msg = new SimpleMailMessage();

            msg.setTo(to);
            msg.setSubject("AspireLearn OTP Verification");

            msg.setText(
                    "Hello 👋,\n\n" +
                            "Your OTP for AspireLearn login is: " + otp + "\n\n" +
                            "This OTP is valid for 5 minutes.\n\n" +
                            "If you did not request this, please ignore this email.\n\n" +
                            "Regards,\nAspireLearn Team"
            );

            //IMPORTANT LINE
            mailSender.send(msg);

            System.out.println("📩 OTP EMAIL SENT TO: " + to);

        } catch (Exception e) {
            System.out.println("❌ EMAIL SEND FAILED: " + e.getMessage());
            throw new RuntimeException("Failed to send OTP");
        }
    }
}