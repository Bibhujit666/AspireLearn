package com.aspirelearn.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import com.aspirelearn.model.Course;

public interface CourseRepository extends MongoRepository<Course, String> {
}