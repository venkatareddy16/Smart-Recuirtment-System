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
}