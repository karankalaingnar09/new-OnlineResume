package com.examly.springapp.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "resumes")
public class Resume {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;
  
  @Column(name = "full_name")
  private String fullName;
  
  private String email;
  private String phone;
  private String summary;
  
  @ElementCollection(fetch = FetchType.EAGER)
  @CollectionTable(name = "resume_skills", joinColumns = @JoinColumn(name = "resume_id"))
  @Column(name = "skill")
  private List<String> skills = new ArrayList<>();
  
  @ElementCollection(fetch = FetchType.EAGER)
  @CollectionTable(name = "resume_education", joinColumns = @JoinColumn(name = "resume_id"))
  @Column(name = "education")
  private List<String> education = new ArrayList<>();
  
  @ElementCollection(fetch = FetchType.EAGER)
  @CollectionTable(name = "resume_experience", joinColumns = @JoinColumn(name = "resume_id"))
  @Column(name = "experience")
  private List<String> experience = new ArrayList<>();

  // Getters & Setters
  public Long getId() { return id; }
  public void setId(Long id) { this.id = id; }

  public String getFullName() { return fullName; }
  public void setFullName(String fullName) { this.fullName = fullName; }

  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }

  public String getPhone() { return phone; }
  public void setPhone(String phone) { this.phone = phone; }

  public String getSummary() { return summary; }
  public void setSummary(String summary) { this.summary = summary; }

  public List<String> getSkills() { return skills; }
  public void setSkills(List<String> skills) { this.skills = skills; }

  public List<String> getEducation() { return education; }
  public void setEducation(List<String> education) { this.education = education; }

  public List<String> getExperience() { return experience; }
  public void setExperience(List<String> experience) { this.experience = experience; }
}