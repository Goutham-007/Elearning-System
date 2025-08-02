package com.project.elearning.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.project.elearning.model.Course;
import com.project.elearning.model.Lesson;
import com.project.elearning.repository.CourseRepository;
import com.project.elearning.repository.LessonRepository;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private LessonRepository lessonRepository;

    @PostMapping("/courses")
public ResponseEntity<Course> addCourse(@RequestBody Course course) {
    Course saved = courseRepository.save(course);
    return ResponseEntity.ok(saved);
}@PutMapping("/courses/{id}")
public ResponseEntity<Course> updateCourse(@PathVariable Long id, @RequestBody Course updated) {
    Course course = courseRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Course not found with id: " + id));

    course.setTitle(updated.getTitle());
    course.setDescription(updated.getDescription());
    course.setCategory(updated.getCategory());
    course.setInstructor(updated.getInstructor());
    course.setImageurl(updated.getImageurl()); 

    Course saved = courseRepository.save(course);
    return ResponseEntity.ok(saved);
}
    @DeleteMapping("/courses/{id}")
    public ResponseEntity<String> deleteCourse(@PathVariable Long id) {
        if (!courseRepository.existsById(id)) {
            return ResponseEntity.badRequest().body("Course not found with id: " + id);
        }
        courseRepository.deleteById(id);
        return ResponseEntity.ok("Course deleted successfully.");
    }

    @PostMapping("/courses/{id}/lessons")
    public ResponseEntity<Lesson> addLesson(@PathVariable Long id, @RequestBody Lesson lesson) {
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found with id: " + id));

        lesson.setCourse(course);
        Lesson saved = lessonRepository.save(lesson);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/courses")
    public ResponseEntity<List<Course>> getAllCourses() {
        List<Course> courses = courseRepository.findAll();
        return ResponseEntity.ok(courses);
    }
}
