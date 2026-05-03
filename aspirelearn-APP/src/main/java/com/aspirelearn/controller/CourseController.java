package com.aspirelearn.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.aspirelearn.model.Course;
import com.aspirelearn.service.CourseService;

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = "*")
public class CourseController {

    private final CourseService service;

    public CourseController(CourseService service) {
        this.service = service;
    }

    @GetMapping
    public List<Course> getAll() {
        return service.getAllCourses();
    }

    @PostMapping
    public Course create(@RequestBody Course course) {
        return service.addCourse(course);
    }

    @PutMapping("/{id}")
    public Course update(@PathVariable String id, @RequestBody Course course) {
        return service.updateCourse(id, course);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable String id) {
        service.deleteCourse(id);
        return "Deleted successfully";
    }
}