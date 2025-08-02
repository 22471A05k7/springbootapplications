package com.nec.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.nec.entity.Student;
import com.nec.repository.StudentRepository;

@Service
public class StudentServiceImpl implements StudentService {

    private final StudentRepository repository;

    public StudentServiceImpl(StudentRepository repository) {
        this.repository = repository;
    }

    @Override
    public List<Student> getAllStudents() {
        return repository.findAll();
    }

    @Override
    public Optional<Student> getStudentById(Long id) {
        return repository.findById(id);
    }

    @Override
    public Student addStudent(Student student) {
        return repository.save(student);
    }

    @Override
    public Student updateStudent(Long id, Student student) {
        Optional<Student> existing = repository.findById(id);
        if (existing.isPresent()) {
            Student s = existing.get();
            s.setName(student.getName());
            s.setRollNumber(student.getRollNumber());
            s.setDepartment(student.getDepartment());
            s.setEmail(student.getEmail());
            s.setActive(student.isActive());
            return repository.save(s);
        } else {
            return null;
        }
    }

    @Override
    public void deleteStudent(Long id) {
        repository.deleteById(id);
    }
}
