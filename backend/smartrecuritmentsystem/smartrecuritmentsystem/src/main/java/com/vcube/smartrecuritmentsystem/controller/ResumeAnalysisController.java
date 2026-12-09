package com.vcube.smartrecuritmentsystem.controller;



import java.io.IOException;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.vcube.smartrecuritmentsystem.dto.ResumeAnalysisResponse;
import com.vcube.smartrecuritmentsystem.entity.ResumeAnalysis;
import com.vcube.smartrecuritmentsystem.repo.ResumeAnalysisRepo;
import com.vcube.smartrecuritmentsystem.service.ResumeAnalysisService;


@RestController
@RequestMapping("/api/resume-analysis")
public class ResumeAnalysisController {

    private final ResumeAnalysisService resumeAnalysisService;
    private final ResumeAnalysisRepo resumeAnalysisRepo;

    public ResumeAnalysisController(
            ResumeAnalysisService resumeAnalysisService,
            ResumeAnalysisRepo resumeAnalysisRepo) {

        this.resumeAnalysisService = resumeAnalysisService;
        this.resumeAnalysisRepo = resumeAnalysisRepo;
    }

    // Analyze resume
    @PostMapping("/{applicationId}/analyze")
    public ResponseEntity<ResumeAnalysisResponse> analyzeResume(
            @PathVariable Long applicationId) throws IOException {

        ResumeAnalysis analysis =
                resumeAnalysisService.analyzeResume(applicationId);

        return ResponseEntity.ok(convertToResponse(analysis));
    }

    // Get existing analysis
    @GetMapping("/{applicationId}")
    public ResponseEntity<ResumeAnalysisResponse> getAnalysis(
            @PathVariable Long applicationId) {

        ResumeAnalysis analysis = resumeAnalysisRepo
                .findByApplicationId(applicationId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Resume analysis not found"));

        return ResponseEntity.ok(convertToResponse(analysis));
    }

    // Convert entity into response DTO
    private ResumeAnalysisResponse convertToResponse(
            ResumeAnalysis analysis) {

        ResumeAnalysisResponse response =
                new ResumeAnalysisResponse();

        response.setMatchScore(analysis.getMatchScore());
        response.setExtractedSkills(analysis.getExtractedSkills());
        response.setMissingSkills(analysis.getMissingSkills());
        response.setStrengths(analysis.getStrengths());
        response.setWeaknesses(analysis.getWeaknesses());
        response.setInterviewQuestions(
                analysis.getInterviewQuestions());
        response.setImprovementSuggestions(
                analysis.getImprovementSuggestions());

        return response;
    }
}
