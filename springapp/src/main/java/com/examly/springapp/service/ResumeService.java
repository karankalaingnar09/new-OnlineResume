package com.examly.springapp.service;

import com.examly.springapp.model.Resume;
import java.util.List;

import org.springframework.stereotype.Service;
@Service
public interface ResumeService {
  Resume saveResume(Resume resume);
  List<Resume> getAllResumes();
  Resume getResume(Long id);
  boolean deleteResume(Long id);
  byte[] generateResumePDF(Long id);
}

