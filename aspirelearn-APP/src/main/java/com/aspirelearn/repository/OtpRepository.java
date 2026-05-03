package com.aspirelearn.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.aspirelearn.model.Otp;

import java.util.Optional;

@Repository
public interface OtpRepository extends MongoRepository<Otp, String> {

    //Find OTP by email
    Optional<Otp> findByEmail(String email);

    //Delete OTP for a specific email
    void deleteByEmail(String email);

    //(Optional but useful) Check if OTP exists
    boolean existsByEmail(String email);
}