package com.project.elearning.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.project.elearning.model.Course;
import com.project.elearning.model.Lesson;
import com.project.elearning.model.User;
import com.project.elearning.repository.CourseRepository;
import com.project.elearning.repository.LessonRepository;
import com.project.elearning.repository.UserRepository;

@RestController
@RequestMapping("/api/student")
public class StudentController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private LessonRepository lessonRepository;

    @GetMapping("/courses")
    public List<Course> getCourses() {
        return courseRepository.findAll();
    }

    @PostMapping("/courses/{id}/enroll")
    public String enroll(@PathVariable Long id, Principal principal) {
        User user = userRepository.findByEmail(principal.getName()).orElseThrow();
        Course course = courseRepository.findById(id).orElseThrow();
        user.getEnrolledCourses().add(course);
        userRepository.save(user);
        return "Enrolled successfully";
    }

    @GetMapping("/mycourses")
    public List<Course> myCourses(Principal principal) {
        User user = userRepository.findByEmail(principal.getName()).orElseThrow();
        return user.getEnrolledCourses();
    }

    @GetMapping("/courses/{id}/lessons")
public List<Lesson> getLessonsForCourse(@PathVariable Long id, Principal principal) {
    User user = userRepository.findByEmail(principal.getName()).orElseThrow();
    Course course = courseRepository.findById(id).orElseThrow();

    if (!user.getEnrolledCourses().contains(course)) {
        throw new RuntimeException("Access denied: Not enrolled in this course");
    }

    return course.getLessons(); 
}
}
