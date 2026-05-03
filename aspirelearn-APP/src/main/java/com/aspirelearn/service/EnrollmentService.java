package com.aspirelearn.service;

import org.springframework.stereotype.Service;
import java.util.List;

import com.aspirelearn.model.Enrollment;
import com.aspirelearn.repository.EnrollmentRepository;

@Service
public class EnrollmentService {

    private final EnrollmentRepository repo;

    public EnrollmentService(EnrollmentRepository repo) {
        this.repo = repo;
    }

    // Enroll user into course (NO duplicate error)
    public Enrollment enroll(String userId, String courseId) {

        // If already enrolled → return existing (no error)
        return repo
                .findByUserIdAndCourseId(userId, courseId)
                .orElseGet(() -> {
                    Enrollment e = new Enrollment(userId, courseId);
                    e.setProgress(0);
                    return repo.save(e);
                });
    }

    // Get user enrollments
    public List<Enrollment> getUserEnrollments(String userId) {
        return repo.findByUserId(userId);
    }

    // Update progress
    public Enrollment updateProgress(String id, int progress) {
        Enrollment e = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Enrollment not found"));

        e.setProgress(progress);
        return repo.save(e);
    }
}