package com.project.elearning.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.project.elearning.model.Lesson;

public interface LessonRepository extends JpaRepository<Lesson, Long> {

}
