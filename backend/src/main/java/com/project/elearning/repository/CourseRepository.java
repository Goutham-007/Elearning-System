package com.project.elearning.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project.elearning.model.Course;

public interface CourseRepository extends JpaRepository<Course, Long> {

}
