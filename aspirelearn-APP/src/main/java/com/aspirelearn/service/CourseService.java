package com.aspirelearn.service;

import org.springframework.stereotype.Service;
import java.util.List;

import com.aspirelearn.model.Course;
import com.aspirelearn.repository.CourseRepository;

@Service
public class CourseService {

    private final CourseRepository repo;

    public CourseService(CourseRepository repo) {
        this.repo = repo;
    }

    public List<Course> getAllCourses() {
        return repo.findAll();
    }

    public Course addCourse(Course course) {
        return repo.save(course);
    }

    public Course updateCourse(String id, Course updated) {
        Course c = repo.findById(id).orElseThrow();
        c.setTitle(updated.getTitle());
        c.setDescription(updated.getDescription());
        c.setPrice(updated.getPrice());
        return repo.save(c);
    }

    public void deleteCourse(String id) {
        repo.deleteById(id);
    }
}