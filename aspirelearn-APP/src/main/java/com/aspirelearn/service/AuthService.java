package com.aspirelearn.service;

import org.springframework.stereotype.Service;

import com.aspirelearn.model.User;
import com.aspirelearn.repository.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepo;

    public AuthService(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    //REGISTER USER
    public User register(String name, String email) {

        //Validate input
        if (name == null || name.trim().isEmpty()) {
            throw new RuntimeException("Name is required");
        }

        if (email == null || email.trim().isEmpty()) {
            throw new RuntimeException("Email is required");
        }

        //Normalize email
        email = normalizeEmail(email);

        System.out.println("REGISTER EMAIL => [" + email + "]");

        //Case-insensitive duplicate check
        if (userRepo.existsByEmailIgnoreCase(email)) {
            throw new RuntimeException("User already exists");
        }

        //Create user
        User user = new User();
        user.setName(name.trim());
        user.setEmail(email);

        //Save user
        User savedUser = userRepo.save(user);

        System.out.println("USER SAVED => " + savedUser.getEmail());

        return savedUser;
    }

    //LOGIN USER
    public User login(String email) {

        if (email == null || email.trim().isEmpty()) {
            throw new RuntimeException("Email is required");
        }

        email = normalizeEmail(email);

        System.out.println("LOGIN ATTEMPT => [" + email + "]");

        User user = userRepo.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new RuntimeException("User not registered"));

        System.out.println(" USER FOUND => " + user.getEmail());

        return user;
    }

    //CHECK USER EXISTS (IMPORTANT FIX)
    public boolean exists(String email) {

        if (email == null || email.trim().isEmpty()) {
            return false;
        }

        email = normalizeEmail(email);

        boolean exists = userRepo.existsByEmailIgnoreCase(email);

        System.out.println("🔍 USER EXISTS CHECK => [" + email + "] = " + exists);

        return exists;
    }

    //HELPER METHOD
    private String normalizeEmail(String email) {
        return email.trim().toLowerCase();
    }
}