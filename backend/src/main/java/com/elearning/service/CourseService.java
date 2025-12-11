package com.elearning.service;

import com.elearning.model.Course;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class CourseService {
    
    private final List<Course> courses = new ArrayList<>();
    private final AtomicLong idCounter = new AtomicLong();

    public CourseService() {
        // Données initiales
        courses.add(new Course(idCounter.incrementAndGet(), "Introduction à Spring Boot", 
                "Apprendre les bases de Spring Boot", "Dr. Martin", 40));
        courses.add(new Course(idCounter.incrementAndGet(), "React pour débutants", 
                "Créer des applications web modernes avec React", "Prof. Dubois", 30));
        courses.add(new Course(idCounter.incrementAndGet(), "OAuth2 et OIDC", 
                "Sécuriser vos applications avec OAuth2", "Dr. Laurent", 25));
    }

    public List<Course> getAllCourses() {
        return new ArrayList<>(courses);
    }

    public Course getCourseById(Long id) {
        return courses.stream()
                .filter(course -> course.getId().equals(id))
                .findFirst()
                .orElse(null);
    }

    public Course createCourse(Course course) {
        course.setId(idCounter.incrementAndGet());
        courses.add(course);
        return course;
    }

    public Course updateCourse(Long id, Course courseDetails) {
        Course course = getCourseById(id);
        if (course != null) {
            course.setTitle(courseDetails.getTitle());
            course.setDescription(courseDetails.getDescription());
            course.setInstructor(courseDetails.getInstructor());
            course.setDuration(courseDetails.getDuration());
        }
        return course;
    }

    public boolean deleteCourse(Long id) {
        return courses.removeIf(course -> course.getId().equals(id));
    }
}
