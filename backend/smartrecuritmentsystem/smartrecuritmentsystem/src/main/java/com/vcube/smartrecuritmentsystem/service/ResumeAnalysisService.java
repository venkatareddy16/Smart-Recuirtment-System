package com.vcube.smartrecuritmentsystem.service;



import java.io.IOException;
import java.time.LocalDateTime;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import com.vcube.smartrecuritmentsystem.dto.ResumeAnalysisResponse;
import com.vcube.smartrecuritmentsystem.entity.Application;
import com.vcube.smartrecuritmentsystem.entity.ResumeAnalysis;
import com.vcube.smartrecuritmentsystem.repo.ApplicationRepo;
import com.vcube.smartrecuritmentsystem.repo.ResumeAnalysisRepo;


@Service
public class ResumeAnalysisService {

    private final ApplicationRepo applicationRepo;
    private final ResumeAnalysisRepo resumeAnalysisRepo;
    private final PdfTextExtractor pdfTextExtractor;
    private final ChatClient chatClient;

    public ResumeAnalysisService(
            ApplicationRepo applicationRepo,
            ResumeAnalysisRepo resumeAnalysisRepo,
            PdfTextExtractor pdfTextExtractor,
            ChatClient.Builder chatClientBuilder) {

        this.applicationRepo = applicationRepo;
        this.resumeAnalysisRepo = resumeAnalysisRepo;
        this.pdfTextExtractor = pdfTextExtractor;
        this.chatClient = chatClientBuilder.build();
    }

    public ResumeAnalysis analyzeResume(Long applicationId)
            throws IOException {

        // 1. Get application details
        Application application = applicationRepo.findById(applicationId)
                .orElseThrow(() ->
                        new RuntimeException("Application not found"));

        // 2. Extract resume text from PDF
        String resumeText = pdfTextExtractor.extractText(
                application.getResumeUrl());

        // 3. Get candidate details
        String candidateSkills = application.getCandidate().getSkills();

        String candidateTitle = application.getCandidate().getTitle();

        Integer experience = application.getCandidate()
                .getExperienceYears();

        // 4. Get job details
        String jobTitle = application.getJob().getTitle();

        String jobDescription = application.getJob().getDescription();

        String requiredSkills = application.getJob().getRequiredSkills();

        // 5. Prepare AI prompt
        String prompt = """
                You are an expert AI recruitment assistant.

                Analyze the candidate resume against the job details.

                CANDIDATE DETAILS:
                Professional Title: %s
                Experience: %s years
                Profile Skills: %s

                JOB DETAILS:
                Job Title: %s
                Job Description: %s
                Required Skills: %s

                RESUME CONTENT:
                %s

                Perform these four AI features:

                1. Resume Analyzer:
                   Extract skills from the resume.
                   Identify candidate strengths and weaknesses.

                2. Job Matching AI:
                   Calculate a match score between 0 and 100.
                   Identify required skills missing from the resume.
                   Base the score on relevant skills, experience
                   and job requirements.

                3. Interview Question Generator:
                   Generate five technical interview questions
                   based on the candidate's missing skills and gaps.

                4. Resume Improvement Assistant:
                   Give practical suggestions to improve the resume.

                IMPORTANT:
                - Use the resume as the primary source of evidence.
                - Do not invent qualifications or experience.
                - Compare skills against the actual job requirements.
                - Return a score between 0 and 100.
                - Keep all text fields clear and concise.
                - Return the result in the requested Java response format.
                """.formatted(
                    candidateTitle,
                    experience,
                    candidateSkills,
                    jobTitle,
                    jobDescription,
                    requiredSkills,
                    resumeText
                );

        // 6. Send prompt to LLM using Spring AI
        ResumeAnalysisResponse aiResponse = chatClient.prompt()
                .user(prompt)
                .call()
                .entity(ResumeAnalysisResponse.class);

        if (aiResponse == null) {
            throw new RuntimeException("AI analysis returned no response");
        }

        // 7. Get existing analysis or create a new one
        ResumeAnalysis analysis = resumeAnalysisRepo
                .findByApplicationId(applicationId)
                .orElseGet(ResumeAnalysis::new);

        // 8. Store AI results in entity
        analysis.setApplication(application);

        analysis.setMatchScore(aiResponse.getMatchScore());

        analysis.setExtractedSkills(aiResponse.getExtractedSkills());

        analysis.setMissingSkills(aiResponse.getMissingSkills());

        analysis.setStrengths(aiResponse.getStrengths());

        analysis.setWeaknesses(aiResponse.getWeaknesses());

        analysis.setInterviewQuestions(
                aiResponse.getInterviewQuestions());

        analysis.setImprovementSuggestions(
                aiResponse.getImprovementSuggestions());

        analysis.setAnalyzedAt(LocalDateTime.now());

        // 9. Save in MySQL
        return resumeAnalysisRepo.save(analysis);
    }
}
