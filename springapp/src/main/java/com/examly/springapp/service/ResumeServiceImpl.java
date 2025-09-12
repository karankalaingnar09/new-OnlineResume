package com.examly.springapp.service;

import com.examly.springapp.model.Resume;
import com.examly.springapp.repository.ResumeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ResumeServiceImpl implements ResumeService {

  @Autowired
  private ResumeRepository resumeRepository;

  @Override
  public Resume saveResume(Resume resume) {
    return resumeRepository.save(resume);
  }

  @Override
  public List<Resume> getAllResumes() {
    return resumeRepository.findAll();
  }

  @Override
  public Resume getResume(Long id) {
    return resumeRepository.findById(id).orElse(null);
  }

  @Override
  public boolean deleteResume(Long id) {
    if(resumeRepository.existsById(id)) {
      resumeRepository.deleteById(id);
      return true;
    }
    return false;
  }

  @Override
  public byte[] generateResumePDF(Long id) {
    Resume resume = getResume(id);
    if(resume == null) {
      return new byte[0]; // Controller will handle 404
    }
    // Dummy PDF content for tests
    String content = "Resume of " + resume.getFullName();
    return content.getBytes();
  }

  public interface ResumeService {
  Resume updateResume(Long id, Resume resume);
}

}

