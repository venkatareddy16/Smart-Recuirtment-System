package com.vcube.smartrecuritmentsystem.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class JobRequest {
    private String title;           // e.g. "Senior Full Stack Java Developer"
    private String description;     // Full job description (used by AI for matching)
    private String requiredSkills;  // e.g. "Java, Spring Boot, MySQL, React"
    private String location;        // e.g. "Remote", "Hyderabad"
    private String experienceLevel; // e.g. "0-2 years", "3-5 years"
    private Long recruiterId;       // The ID of the recruiter posting this job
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
	public Long getRecruiterId() {
		return recruiterId;
	}
	public void setRecruiterId(Long recruiterId) {
		this.recruiterId = recruiterId;
	}
    
    
    
    
    
    
}