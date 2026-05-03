package com.aspirelearn.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "users")
public class User {

    @Id
    private String id;

    private String name;

    @Indexed(unique = true)
    private String email;

    //Default constructor (required by Spring)
    public User() {}

    //Parameterized constructor
    public User(String name, String email) {
        this.name = normalizeName(name);
        this.email = normalizeEmail(email);
    }

    //NORMALIZATION METHODS

    private String normalizeEmail(String email) {
        return email == null ? null : email.trim().toLowerCase();
    }

    private String normalizeName(String name) {
        return name == null ? null : name.trim();
    }

    //GETTERS

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    //SETTERS

    public void setId(String id) {
        this.id = id;
    }

    public void setName(String name) {
        this.name = normalizeName(name);
    }

    public void setEmail(String email) {
        this.email = normalizeEmail(email);
    }

    //DEBUG / LOGGING

    @Override
    public String toString() {
        return "User{" +
                "id='" + id + '\'' +
                ", name='" + name + '\'' +
                ", email='" + email + '\'' +
                '}';
    }
}