 package com.examly.springapp.controller;

import com.examly.springapp.model.Resume;
import com.examly.springapp.service.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "http://localhost:8081")
public class ResumeController {

  @Autowired
  private ResumeService resumeService;

  @PostMapping
  public ResponseEntity<Resume> saveResume(@RequestBody Resume resume) {
    Resume saved = resumeService.saveResume(resume);
    return ResponseEntity.ok(saved);
  }

  @GetMapping
  public ResponseEntity<List<Resume>> getAllResumes() {
    return ResponseEntity.ok(resumeService.getAllResumes());
  }

  @GetMapping("/{id}")
  public ResponseEntity<Resume> getResume(@PathVariable Long id) {
    Resume resume = resumeService.getResume(id);
    if (resume == null) {
      return ResponseEntity.notFound().build();
    }
    return ResponseEntity.ok(resume);
  }

  @PutMapping("/{id}")
  public ResponseEntity<Resume> updateResume(@PathVariable Long id, @RequestBody Resume resume) {
    Resume existing = resumeService.getResume(id);
    if (existing == null) {
      return ResponseEntity.notFound().build();
    }
    resume.setId(id);
    Resume updated = resumeService.saveResume(resume);
    return ResponseEntity.ok(updated);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> deleteResume(@PathVariable Long id) {
    Resume existing = resumeService.getResume(id);
    if (existing == null) {
      return ResponseEntity.notFound().build();
    }
    resumeService.deleteResume(id); // ensure service is called
    return ResponseEntity.ok().build(); // ✅ matches test
  }


@GetMapping("/{id}/pdf")
public ResponseEntity<byte[]> generatePDF(@PathVariable Long id) {
Resume resume = resumeService.getResume(id);
if (resume == null) {
return ResponseEntity.notFound().build();
}

byte[] pdf = resumeService.generateResumePDF(id);

return ResponseEntity.ok()
.contentType(MediaType.APPLICATION_PDF)
.header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"resume.pdf\"") // ✅ contains "attachment"
.body(pdf);
}
}
