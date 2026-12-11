package com.vcube.smartrecuritmentsystem.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "resume_analysis")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResumeAnalysis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Links this AI analysis directly to the specific job application
    @OneToOne
    @JoinColumn(name = "application_id",referencedColumnName="id",nullable = false)
    private Application application;

    // AI Feature 2: Job-Description Match Score (e.g., 85.5%)
    private Double matchScore;

    // AI Feature 1: Skills extracted from the uploaded PDF resume
    @Column(columnDefinition = "TEXT")
    private String extractedSkills;

    // Skills mentioned in the Job that are missing in the Candidate's resume
    @Column(columnDefinition = "TEXT")
    private String missingSkills;

    // AI-identified candidate strengths
    @Column(columnDefinition = "TEXT")
    private String strengths;

    // AI-identified candidate weaknesses / gaps
    @Column(columnDefinition = "TEXT")
    private String weaknesses;

    // AI Feature 3: Auto-generated interview questions tailored to candidate gaps
    @Column(columnDefinition = "TEXT")
    private String interviewQuestions;

    // AI Feature 4: Resume Improvement Assistant feedback
    @Column(columnDefinition = "TEXT")
    private String improvementSuggestions;

    private LocalDateTime analyzedAt = LocalDateTime.now();

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Application getApplication() {
		return application;
	}

	public void setApplication(Application application) {
		this.application = application;
	}

	public Double getMatchScore() {
		return matchScore;
	}

	public void setMatchScore(Double matchScore) {
		this.matchScore = matchScore;
	}

	public String getExtractedSkills() {
		return extractedSkills;
	}

	public void setExtractedSkills(String extractedSkills) {
		this.extractedSkills = extractedSkills;
	}

	public String getMissingSkills() {
		return missingSkills;
	}

	public void setMissingSkills(String missingSkills) {
		this.missingSkills = missingSkills;
	}

	public String getStrengths() {
		return strengths;
	}

	public void setStrengths(String strengths) {
		this.strengths = strengths;
	}

	public String getWeaknesses() {
		return weaknesses;
	}

	public void setWeaknesses(String weaknesses) {
		this.weaknesses = weaknesses;
	}

	public String getInterviewQuestions() {
		return interviewQuestions;
	}

	public void setInterviewQuestions(String interviewQuestions) {
		this.interviewQuestions = interviewQuestions;
	}

	public String getImprovementSuggestions() {
		return improvementSuggestions;
	}

	public void setImprovementSuggestions(String improvementSuggestions) {
		this.improvementSuggestions = improvementSuggestions;
	}

	public LocalDateTime getAnalyzedAt() {
		return analyzedAt;
	}

	public void setAnalyzedAt(LocalDateTime analyzedAt) {
		this.analyzedAt = analyzedAt;
	}
    
    
    
    
}