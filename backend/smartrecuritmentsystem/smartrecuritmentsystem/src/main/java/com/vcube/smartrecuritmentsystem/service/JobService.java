package com.vcube.smartrecuritmentsystem.service;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.vcube.smartrecuritmentsystem.dto.JobRequest;
import com.vcube.smartrecuritmentsystem.entity.Job;
import com.vcube.smartrecuritmentsystem.entity.User;
import com.vcube.smartrecuritmentsystem.repo.JobRepo;
import com.vcube.smartrecuritmentsystem.repo.UserRepo;

@Service
public class JobService {

    @Autowired
    private JobRepo jobRepository;

    @Autowired
    private UserRepo userRepository;

    // 1. Post a new job (Recruiter)
    @Transactional
    public Job postJob(JobRequest request) {
        User recruiter = userRepository.findById(request.getRecruiterId())
                .orElseThrow(() -> new RuntimeException("Recruiter not found with ID: " + request.getRecruiterId()));

        Job job = new Job();
        job.setTitle(request.getTitle());
        job.setDescription(request.getDescription());
        job.setRequiredSkills(request.getRequiredSkills());
        job.setLocation(request.getLocation());
        job.setExperienceLevel(request.getExperienceLevel());
        job.setStatus("OPEN");
        job.setRecruiter(recruiter);

        return jobRepository.save(job);
    }

    // 2. Get all open jobs (Candidates can browse)
    public List<Job> getAllOpenJobs() {
        return jobRepository.findByStatus("OPEN");
    }

    // 3. Get single job details by ID
    public Job getJobById(Long id) {
        return jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found with ID: " + id));
    }

    // 4. Get all jobs posted by a specific recruiter
    public List<Job> getJobsByRecruiter(Long recruiterId) {
        return jobRepository.findByRecruiterId(recruiterId);
    }
    
    // UPDATE JOB METHOD
    public Job updateJob(Long id, JobRequest request) {
        // 1. Find the existing job by ID or throw an exception if not found
        Job existingJob = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found with ID: " + id));

        // 2. Update the fields from the request
        if (request.getTitle() != null) {
            existingJob.setTitle(request.getTitle());
        }
        if (request.getDescription() != null) {
            existingJob.setDescription(request.getDescription());
        }
        if (request.getRequiredSkills() != null) {
            existingJob.setRequiredSkills(request.getRequiredSkills());
        }
        if (request.getLocation() != null) {
            existingJob.setLocation(request.getLocation());
        }
        if (request.getExperienceLevel() != null) {
            existingJob.setExperienceLevel(request.getExperienceLevel());
        }

        // 3. Save and return the updated job
        return jobRepository.save(existingJob);
    }

    // DELETE JOB METHOD
    public String deleteJob(Long id) {
        // 1. Check if the job exists before deleting
        Job job = jobRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Job not found with ID: " + id));

        // 2. Delete the job from the database
        jobRepository.delete(job);

        // 3. Return confirmation message
        return "Job deleted successfully with ID: " + id;
    }
}
