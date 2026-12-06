package com.vcube.smartrecuritmentsystem.controller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.vcube.smartrecuritmentsystem.entity.Application;
import com.vcube.smartrecuritmentsystem.service.ApplicationService;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    // 1. APPLY FOR A JOB: POST /api/applications/apply/{jobId} (Candidate)
    @PostMapping(value = "/apply/{jobId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Application> applyForJob(
            @PathVariable Long jobId,
            @RequestParam("userId") Long userId,
            @RequestParam(value = "file", required = false) MultipartFile file,
            @RequestParam(value = "coverNote", required = false) String coverNote) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(applicationService.applyForJob(jobId, userId, file, coverNote));
    }

    // 2. GET MY APPLICATIONS: GET /api/applications/candidate/{userId} (Candidate)
    @GetMapping("/candidate/{userId}")
    public ResponseEntity<List<Application>> getCandidateApplications(@PathVariable Long userId) {
        return ResponseEntity.status(HttpStatus.OK)
                .body(applicationService.getApplicationsByCandidate(userId));
    }

    // 3. EDIT APPLICATION: PUT /api/applications/update/{id} (Candidate)
    @PutMapping(value = "/update/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Application> updateApplication(
            @PathVariable Long id,
            @RequestParam(value = "file", required = false) MultipartFile file,
            @RequestParam(value = "coverNote", required = false) String coverNote) {
        return ResponseEntity.status(HttpStatus.OK)
                .body(applicationService.updateApplication(id, file, coverNote));
    }

    // 4. DELETE APPLICATION: DELETE /api/applications/delete/{id} (Candidate)
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteApplication(@PathVariable Long id) {
        return ResponseEntity.status(HttpStatus.NO_CONTENT)
                .body(applicationService.deleteApplication(id));
    }

    // 5. GET APPLICANTS FOR A JOB: GET /api/applications/job/{jobId} (Recruiter)
    @GetMapping("/job/{jobId}")
    public ResponseEntity<List<Application>> getJobApplications(@PathVariable Long jobId) {
        return ResponseEntity.status(HttpStatus.OK)
                .body(applicationService.getApplicationsByJob(jobId));
    }

    // 6. CHANGE STATUS: PATCH /api/applications/{id}/status (Recruiter)
    @PatchMapping("/{id}/status")
    public ResponseEntity<Application> updateStatus(
            @PathVariable Long id,
            @RequestParam("status") String status) {
        return ResponseEntity.status(HttpStatus.OK)
                .body(applicationService.updateApplicationStatus(id, status));
    }

    // 7. GET SINGLE APPLICATION: GET /api/applications/{id} (Authenticated)
    @GetMapping("/{id}")
    public ResponseEntity<Application> getApplicationById(@PathVariable Long id) {
        return ResponseEntity.status(HttpStatus.OK)
                .body(applicationService.getApplicationById(id));
    }
}