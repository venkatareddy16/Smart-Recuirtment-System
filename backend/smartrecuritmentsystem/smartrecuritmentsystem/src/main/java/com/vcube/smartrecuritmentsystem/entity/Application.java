package com.vcube.smartrecuritmentsystem.entity;


import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "applications")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // The job the candidate is applying for
    @ManyToOne
    @JoinColumn(name = "job_id",referencedColumnName="id", nullable = false)
    private Job job;

    // The candidate who applied
    @ManyToOne
    @JoinColumn(name = "candidate_id",referencedColumnName="id", nullable = false)
    private Candidate candidate;

    // Path or filename of the PDF resume uploaded for THIS specific job application
    private String resumeUrl;

    // Status: "APPLIED", "SHORTLISTED", "REJECTED"
    @Column(nullable = false)
    private String status = "APPLIED";

    // Optional short note or message from candidate
    @Column(columnDefinition = "TEXT")
    private String coverNote;

    private LocalDateTime appliedAt = LocalDateTime.now();

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Job getJob() {
		return job;
	}

	public void setJob(Job job) {
		this.job = job;
	}

	public Candidate getCandidate() {
		return candidate;
	}

	public void setCandidate(Candidate candidate) {
		this.candidate = candidate;
	}

	public String getResumeUrl() {
		return resumeUrl;
	}

	public void setResumeUrl(String resumeUrl) {
		this.resumeUrl = resumeUrl;
	}

	public String getStatus() {
		return status;
	}

	public void setStatus(String status) {
		this.status = status;
	}

	public String getCoverNote() {
		return coverNote;
	}

	public void setCoverNote(String coverNote) {
		this.coverNote = coverNote;
	}

	public LocalDateTime getAppliedAt() {
		return appliedAt;
	}

	public void setAppliedAt(LocalDateTime appliedAt) {
		this.appliedAt = appliedAt;
	}
    
    
    
}