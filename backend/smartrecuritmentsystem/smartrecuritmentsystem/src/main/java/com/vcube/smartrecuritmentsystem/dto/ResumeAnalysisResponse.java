package com.vcube.smartrecuritmentsystem.dto;


import lombok.Data;

@Data
public class ResumeAnalysisResponse {

    private Double matchScore;

    private String extractedSkills;

    private String missingSkills;

    private String strengths;

    private String weaknesses;

    private String interviewQuestions;

    private String improvementSuggestions;
}
