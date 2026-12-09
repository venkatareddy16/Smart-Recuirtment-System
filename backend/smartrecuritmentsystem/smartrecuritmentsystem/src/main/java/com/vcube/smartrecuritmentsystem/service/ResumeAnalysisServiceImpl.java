package com.vcube.smartrecuritmentsystem.service;



import java.time.LocalDateTime;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import com.vcube.smartrecuritmentsystem.dto.ResumeAnalysisResponse;
import com.vcube.smartrecuritmentsystem.entity.Application;
import com.vcube.smartrecuritmentsystem.entity.ResumeAnalysis;
import com.vcube.smartrecuritmentsystem.repo.ApplicationRepo;
import com.vcube.smartrecuritmentsystem.repo.ResumeAnalysisRepo;

@Service
public class ResumeAnalysisServiceImpl {

    private final ChatClient chatClient;
    private final ApplicationRepo applicationRepo;
    private final ResumeAnalysisRepo analysisRepo;
    private final PdfTextExtractor pdfTextExtractor;

    public ResumeAnalysisServiceImpl(
            ChatClient.Builder chatClientBuilder,
            ApplicationRepo applicationRepo,
            ResumeAnalysisRepo analysisRepo,
            PdfTextExtractor pdfTextExtractor) {

        this.chatClient = chatClientBuilder.build();
        this.applicationRepo = applicationRepo;
        this.analysisRepo = analysisRepo;
        this.pdfTextExtractor = pdfTextExtractor;
    }

    public ResumeAnalysisResponse analyzeResume(Long applicationId)
            throws Exception {

        // 1. Fetch Application
        Application application = applicationRepo.findById(applicationId)
                .orElseThrow(() ->
                        new RuntimeException("Application not found"));

        // 2. Extract Resume Text
        String resumeText =
                pdfTextExtractor.extractText(application.getResumeUrl());

        if (resumeText == null || resumeText.isBlank()) {
            throw new RuntimeException("Resume contains no readable text");
        }

        // 3. Fetch Candidate Skills
        String candidateSkills =
                application.getCandidate().getSkills();

        // 4. Fetch Job Details
        String jobDescription =
                application.getJob().getDescription();

        String requiredSkills =
                application.getJob().getRequiredSkills();

        // 5. Prepare AI Prompt
        String prompt = """
                You are an expert technical recruiter.

                Analyze the candidate resume against the job requirements.

                RESUME:
                %s

                CANDIDATE SKILLS:
                %s

                JOB DESCRIPTION:
                %s

                REQUIRED SKILLS:
                %s

                Evaluate the candidate and return the following fields:

                1. matchScore: Score between 0 and 100.
                2. extractedSkills: Skills found in the resume.
                3. missingSkills: Required skills missing from the resume.
                4. strengths: Candidate strengths.
                5. weaknesses: Candidate weaknesses.
                6. interviewQuestions: Relevant technical interview questions.
                7. improvementSuggestions: Suggestions to improve the resume.

                Return the result in JSON format matching the requested fields.
                """.formatted(
                    resumeText,
                    candidateSkills,
                    jobDescription,
                    requiredSkills
                );

        // 6. Send Prompt to Ollama
        ResumeAnalysisResponse response = chatClient.prompt()
                .user(prompt)
                .call()
                .entity(ResumeAnalysisResponse.class);

        // 7. Save Analysis in Database
        ResumeAnalysis analysis = new ResumeAnalysis();

        analysis.setApplication(application);
        analysis.setMatchScore(response.getMatchScore());
        analysis.setExtractedSkills(response.getExtractedSkills());
        analysis.setMissingSkills(response.getMissingSkills());
        analysis.setStrengths(response.getStrengths());
        analysis.setWeaknesses(response.getWeaknesses());

        analysis.setInterviewQuestions(
                response.getInterviewQuestions());

        analysis.setImprovementSuggestions(
                response.getImprovementSuggestions());

        analysis.setAnalyzedAt(LocalDateTime.now());

        analysisRepo.save(analysis);

        // 8. Return Response
        return response;
    }
}
