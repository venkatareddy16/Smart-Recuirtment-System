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
}