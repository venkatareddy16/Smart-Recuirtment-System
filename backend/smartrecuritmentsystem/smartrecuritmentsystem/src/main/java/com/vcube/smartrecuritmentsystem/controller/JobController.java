package com.vcube.smartrecuritmentsystem.controller;



import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vcube.smartrecuritmentsystem.dto.JobRequest;
import com.vcube.smartrecuritmentsystem.entity.Job;
import com.vcube.smartrecuritmentsystem.service.JobService;

@CrossOrigin(origins="http://localhost:5173")
@RestController
@RequestMapping("/api/jobs")
public class JobController {

    @Autowired
    private JobService jobService;

    // 1. POST A JOB: POST /api/jobs/save
    @PostMapping("/save")
    public ResponseEntity<Job> createJob(@RequestBody JobRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(jobService.postJob(request));
    }

    // 2. GET ALL OPEN JOBS: GET /api/jobs/all
    @GetMapping("/all")
    public ResponseEntity<List<Job>> getAllJobs() {
        return ResponseEntity.status(HttpStatus.OK).body(jobService.getAllOpenJobs());
    }

    // 3. GET SINGLE JOB DETAILS: GET /api/jobs/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Job> getJobById(@PathVariable Long id) {
        return ResponseEntity.status(HttpStatus.OK).body(jobService.getJobById(id));
    }

    // 4. GET JOBS BY RECRUITER: GET /api/jobs/recruiter/{recruiterId}
    @GetMapping("/recruiter/{recruiterId}")
    public ResponseEntity<List<Job>> getJobsByRecruiter(@PathVariable Long recruiterId) {
        return ResponseEntity.status(HttpStatus.OK).body(jobService.getJobsByRecruiter(recruiterId));
    }

    // 5. UPDATE A JOB: PUT /api/jobs/update/{id}
    @PutMapping("/update/{id}")
    public ResponseEntity<Job> updateJob(@PathVariable Long id, @RequestBody JobRequest request) {
        return ResponseEntity.status(HttpStatus.OK).body(jobService.updateJob(id, request));
    }

    // 6. DELETE A JOB: DELETE /api/jobs/delete/{id}
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteJob(@PathVariable Long id) {
        jobService.deleteJob(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).body("Job deleted successfully with ID: " + id);
    }
}