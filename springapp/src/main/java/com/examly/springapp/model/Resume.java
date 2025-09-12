package com.examly.springapp.model;

import javax.persistence.ElementCollection;
import javax.persistence.Entity;
import javax.persistence.GeneratedValue;
import javax.persistence.GenerationType;
import javax.persistence.Id;
import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Pattern;
import javax.validation.constraints.Size;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Resume {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @NotBlank(message = "Full Name is required")
  @Size(min = 3, message = "Full Name must be at least 3 characters")
  private String fullName;

  @NotBlank(message = "Email is required")
  @Email(message = "Invalid email format")
  private String email;

  @NotBlank(message = "Phone is required")
  @Pattern(regexp = "^\\d{10,15}$", message = "Phone must be 10–15 digits")
  private String phone;

  @NotBlank(message = "Summary is required")
  @Size(min = 10, message = "Summary must be at least 10 characters")
  private String summary;

  @ElementCollection
  private List<String> skills = new ArrayList<>();

  @ElementCollection
  private List<String> education = new ArrayList<>();

  @ElementCollection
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

