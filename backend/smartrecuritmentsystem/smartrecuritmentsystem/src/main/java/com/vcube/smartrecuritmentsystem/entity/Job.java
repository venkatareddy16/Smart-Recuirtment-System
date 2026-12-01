package com.vcube.smartrecuritmentsystem.entity;


import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "jobs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // The recruiter who posted this job opening
    @ManyToOne
    @JoinColumn(name = "recruiter_id",referencedColumnName = "id", nullable = false)
    private User recruiter;

    @Column(nullable = false)
    private String title;

    // Full description (used by the AI engine to evaluate candidates)
    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    // Required skills (e.g., "Java, Spring Boot, MySQL, REST APIs")
    @Column(columnDefinition = "TEXT", nullable = false)
    private String requiredSkills;

    // e.g., "Remote", "Bangalore", "Hyderabad"
    private String location;

    // e.g., "0-2 years", "3-5 years", "Senior"
    private String experienceLevel;

    // "OPEN" or "CLOSED"
    @Column(nullable = false)
    private String status = "OPEN";

    private LocalDateTime createdAt = LocalDateTime.now();

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public User getRecruiter() {
		return recruiter;
	}

	public void setRecruiter(User recruiter) {
		this.recruiter = recruiter;
	}

	public String getTitle() {
		return title;
	}

	public void setTitle(String title) {
		this.title = title;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getRequiredSkills() {
		return requiredSkills;
	}

	public void setRequiredSkills(String requiredSkills) {
		this.requiredSkills = requiredSkills;
	}

	public String getLocation() {
		return location;
	}

	public void setLocation(String location) {
		this.location = location;
	}

	public String getExperienceLevel() {
		return experienceLevel;
	}

	public void setExperienceLevel(String experienceLevel) {
		this.experienceLevel = experienceLevel;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}
    
    
    
}