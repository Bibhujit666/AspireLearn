package com.aspirelearn.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.aspirelearn.model.User;

import java.util.Optional;
import java.util.List;

@Repository
public interface UserRepository extends MongoRepository<User, String> {

    //FIND USER BY EMAIL (CASE-INSENSITIVE)
    Optional<User> findByEmailIgnoreCase(String email);

    //CHECK USER EXISTS (CASE-INSENSITIVE)
    boolean existsByEmailIgnoreCase(String email);

    //SEARCH USERS BY NAME (OPTIONAL FEATURE)
    List<User> findByNameContainingIgnoreCase(String name);

}