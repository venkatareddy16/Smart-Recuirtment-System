package com.vcube.smartrecuritmentsystem.service;


import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.vcube.smartrecuritmentsystem.entity.Application;
import com.vcube.smartrecuritmentsystem.entity.Candidate;
import com.vcube.smartrecuritmentsystem.entity.Job;
import com.vcube.smartrecuritmentsystem.repo.ApplicationRepo;
import com.vcube.smartrecuritmentsystem.repo.CandidateRepo;
import com.vcube.smartrecuritmentsystem.repo.JobRepo;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepo applicationRepo;

    @Autowired
    private JobRepo jobRepo;

    @Autowired
    private CandidateRepo candidateRepo;

    private final Path uploadDir = Paths.get("uploads/resumes");

    // 1. APPLY FOR A JOB (Candidate)
    public Application applyForJob(Long jobId, Long userId, MultipartFile file, String coverNote) {
        Job job = jobRepo.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found with ID: " + jobId));

        Candidate candidate = candidateRepo.findByUserId(userId)
                .orElseGet(() -> candidateRepo.findById(userId)
                        .orElseThrow(() -> new RuntimeException("Candidate not found for ID: " + userId)));

        if (applicationRepo.existsByJobIdAndCandidateId(job.getId(), candidate.getId())) {
            throw new RuntimeException("You have already applied for this job.");
        }

        String savedFileName = null;
        if (file != null && !file.isEmpty()) {
            savedFileName = saveResumeFile(file);
        }

        Application application = new Application();
        application.setJob(job);
        application.setCandidate(candidate);
        application.setResumeUrl(savedFileName);
        application.setStatus("APPLIED");
        application.setCoverNote(coverNote);
        application.setAppliedAt(LocalDateTime.now());

        return applicationRepo.save(application);
    }

    // 2. GET APPLICATIONS BY CANDIDATE (Candidate)
    public List<Application> getApplicationsByCandidate(Long userId) {
        Candidate candidate = candidateRepo.findByUserId(userId)
                .orElseGet(() -> candidateRepo.findById(userId)
                        .orElseThrow(() -> new RuntimeException("Candidate not found for ID: " + userId)));
        return applicationRepo.findByCandidateId(candidate.getId());
    }

    // 3. EDIT APPLICATION (Candidate: coverNote and/or resume PDF)
    public Application updateApplication(Long id, MultipartFile file, String coverNote) {
        Application existing = getApplicationById(id);

        if (coverNote != null) {
            existing.setCoverNote(coverNote);
        }

        if (file != null && !file.isEmpty()) {
            existing.setResumeUrl(saveResumeFile(file));
        }

        return applicationRepo.save(existing);
    }

    // 4. DELETE APPLICATION (Candidate)
    public String deleteApplication(Long id) {
        Application application = getApplicationById(id);
        applicationRepo.delete(application);
        return "Application deleted successfully with ID: " + id;
    }

    // 5. GET APPLICATIONS FOR A JOB (Recruiter)
    public List<Application> getApplicationsByJob(Long jobId) {
        return applicationRepo.findByJobId(jobId);
    }

    // 6. UPDATE APPLICATION STATUS (Recruiter: APPLIED / SHORTLISTED / REJECTED)
    public Application updateApplicationStatus(Long id, String status) {
        Application application = getApplicationById(id);
        application.setStatus(status.toUpperCase());
        return applicationRepo.save(application);
    }

    // 7. GET SINGLE APPLICATION BY ID
    public Application getApplicationById(Long id) {
        return applicationRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found with ID: " + id));
    }

    private String saveResumeFile(MultipartFile file) {
        try {
            if (!Files.exists(uploadDir)) {
                Files.createDirectories(uploadDir);
            }
            String uniqueName = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path targetPath = uploadDir.resolve(uniqueName);
            Files.copy(file.getInputStream(), targetPath);
            return uniqueName;
        } catch (IOException e) {
            throw new RuntimeException("Could not save resume file: " + e.getMessage(), e);
        }
    }
}