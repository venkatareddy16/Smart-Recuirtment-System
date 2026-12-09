
import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";

import {
  analyzeResume,
  getResumeAnalysis
} from "../../services/ResumeAnalysisService";

import "./ResumeAnalysis.css";

export default function ResumeAnalysis() {

  const { applicationId } = useParams();
  const location = useLocation();

  const isRecruiter = location.pathname.startsWith("/recruiter/");

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Both Candidate and Recruiter can GET analysis
  useEffect(() => {
    fetchAnalysis();
  }, [applicationId]);

  const fetchAnalysis = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getResumeAnalysis(applicationId);
      setAnalysis(response.data);

    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
        "Resume analysis not found."
      );
    } finally {
      setLoading(false);
    }
  };

  // Only Candidate can POST analysis
  const handleAnalyze = async () => {
    try {
      setLoading(true);
      setError("");
      setAnalysis(null);

      const response = await analyzeResume(applicationId);
      setAnalysis(response.data);

    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
        "Failed to analyze resume. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resume-analysis-container">

      <h2>AI Resume Analysis</h2>

      <p>Application ID: {applicationId}</p>

      {/* Only Candidate sees Analyze button */}
      {!isRecruiter && (
        <button
          className="analyze-btn"
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? "Analyzing Resume..." : "Analyze Resume"}
        </button>
      )}

      {loading && <p>Please wait...</p>}

      {error && (
        <p className="analysis-error">{error}</p>
      )}

      {analysis && (
        <div className="analysis-results">

          <h3>Analysis Results</h3>

          <div className="analysis-item">
            <h4>Match Score</h4>
            <p>{analysis.matchScore}%</p>
          </div>

          <div className="analysis-item">
            <h4>Extracted Skills</h4>
            <p>{analysis.extractedSkills}</p>
          </div>

          <div className="analysis-item">
            <h4>Missing Skills</h4>
            <p>{analysis.missingSkills}</p>
          </div>

          <div className="analysis-item">
            <h4>Strengths</h4>
            <p>{analysis.strengths}</p>
          </div>

          <div className="analysis-item">
            <h4>Weaknesses</h4>
            <p>{analysis.weaknesses}</p>
          </div>

          <div className="analysis-item">
            <h4>Interview Questions</h4>
            <p>{analysis.interviewQuestions}</p>
          </div>

          <div className="analysis-item">
            <h4>Improvement Suggestions</h4>
            <p>{analysis.improvementSuggestions}</p>
          </div>

          {analysis.analyzedAt && (
            <p className="analyzed-date">
              Analyzed At: {analysis.analyzedAt}
            </p>
          )}

        </div>
      )}

    </div>
  );
}
