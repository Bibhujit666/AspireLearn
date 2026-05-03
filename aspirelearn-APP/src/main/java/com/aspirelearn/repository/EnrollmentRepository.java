package com.aspirelearn.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.aspirelearn.model.Enrollment;

import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends MongoRepository<Enrollment, String> {

    // Get all enrollments of a user
    List<Enrollment> findByUserId(String userId);

    // Check if user already enrolled in a course
    Optional<Enrollment> findByUserIdAndCourseId(String userId, String courseId);
}