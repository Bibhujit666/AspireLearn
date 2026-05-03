package com.aspirelearn.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "enrollments")
public class Enrollment {

    @Id
    private String id;

    private String userId;
    private String courseId;
    private int progress;

    //Default constructor (IMPORTANT for MongoDB)
    public Enrollment() {}

    //Parameterized constructor
    public Enrollment(String userId, String courseId) {
        this.userId = userId;
        this.courseId = courseId;
        this.progress = 0; // default progress
    }

    //Getters & Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getCourseId() { return courseId; }
    public void setCourseId(String courseId) { this.courseId = courseId; }

    public int getProgress() { return progress; }
    public void setProgress(int progress) { this.progress = progress; }
}