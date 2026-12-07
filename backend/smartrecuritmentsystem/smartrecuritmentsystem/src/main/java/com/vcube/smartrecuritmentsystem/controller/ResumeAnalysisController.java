package com.vcube.smartrecuritmentsystem.controller;



import org.springframework.web.bind.annotation.*;

import com.vcube.smartrecuritmentsystem.dto.ResumeAnalysisResponse;
import com.vcube.smartrecuritmentsystem.entity.ResumeAnalysis;
import com.vcube.smartrecuritmentsystem.repo.ResumeAnalysisRepo;
import com.vcube.smartrecuritmentsystem.service.ResumeAnalysisServiceImpl;

@RestController
@RequestMapping("/resume-analysis")
public class ResumeAnalysisController {

    private final ResumeAnalysisServiceImpl analysisService;
    private final ResumeAnalysisRepo analysisRepo;

    public ResumeAnalysisController(
            ResumeAnalysisServiceImpl analysisService,
            ResumeAnalysisRepo analysisRepo) {

        this.analysisService = analysisService;
        this.analysisRepo = analysisRepo;
    }

    @PostMapping("/analyze/{applicationId}")
    public ResumeAnalysisResponse analyzeResume(
            @PathVariable Long applicationId) throws Exception {

        return analysisService.analyzeResume(applicationId);
    }

    @GetMapping("/{applicationId}")
    public ResumeAnalysis getAnalysis(
            @PathVariable Long applicationId) {

        return analysisRepo.findByApplicationId(applicationId)
                .orElseThrow(() ->
                        new RuntimeException("Analysis not found"));
    }
}
