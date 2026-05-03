package com.aspirelearn.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.aspirelearn.model.Enrollment;
import com.aspirelearn.service.EnrollmentService;

@RestController
@RequestMapping("/api/enrollments")
@CrossOrigin(origins = "*")
public class EnrollmentController {

    private final EnrollmentService service;

    public EnrollmentController(EnrollmentService service) {
        this.service = service;
    }

    //ENROLL USER (UPDATED)
    @PostMapping("/{courseId}")
    public Enrollment enroll(
            @PathVariable String courseId,
            @RequestParam String userId) {

        return service.enroll(userId, courseId);
    }

    //GET USER ENROLLMENTS
    @GetMapping("/{userId}")
    public List<Enrollment> getByUser(@PathVariable String userId) {
        return service.getUserEnrollments(userId);
    }

    //UPDATE PROGRESS
    @PutMapping("/{id}")
    public Enrollment update(
            @PathVariable String id,
            @RequestParam int progress) {

        return service.updateProgress(id, progress);
    }
}