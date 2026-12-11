package com.vcube.smartrecuritmentsystem.dto;


import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResumeAnalysisResponse {

    private Double matchScore;

    private String extractedSkills;

    private String missingSkills;

    private String strengths;

    private String weaknesses;

    private String interviewQuestions;

    private String improvementSuggestions;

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
    
    
    
}

