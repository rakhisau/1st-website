import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import supabase from "@/lib/customSupabaseClient";

export default function ApplyJob() {
  const { jobId } = useParams();

  // Job details
  const [job, setJob] = useState(null);
  const [loadingJob, setLoadingJob] = useState(true);

  // Form fields
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [resumeFile, setResumeFile] = useState(null);

  // UI state
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  // Load job info from DB
  useEffect(() => {
    const loadJob = async () => {
      setLoadingJob(true);
      const { data, error } = await supabase
        .from("job_openings")
        .select("title, company, location, job_type")
        .eq("id", jobId)
        .single();

      if (!error) setJob(data);
      setLoadingJob(false);
    };

    if (jobId) loadJob();
  }, [jobId]);

  // Submit application
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg("");

    if (!fullName || !phone || !email) {
      setStatusMsg("Please fill Full Name, Phone and Email.");
      return;
    }

    if (!resumeFile) {
      setStatusMsg("Please upload your resume.");
      return;
    }

    try {
      setSubmitting(true);

      // 1) Upload resume to Supabase Storage
      // Make sure you created a storage bucket named: resumes
      const fileExt = resumeFile.name.split(".").pop();
      const safeName = `${Date.now()}-${Math.random()
        .toString(16)
        .slice(2)}.${fileExt}`;
      const filePath = `job-${jobId}/${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from("resumes")
        .upload(filePath, resumeFile, { upsert: false });

      if (uploadError) throw uploadError;

      // 2) Get public URL (or you can use signed URL later)
      const { data: publicUrlData } = supabase.storage
        .from("resumes")
        .getPublicUrl(filePath);

      const resume_url = publicUrlData?.publicUrl || "";

      // 3) Insert application row
      const { error: insertError } = await supabase
        .from("job_applications")
        .insert([
          {
            job_id: jobId,
            full_name: fullName,
            phone,
            email,
            message,
            resume_url,
          },
        ]);

      if (insertError) throw insertError;

      setStatusMsg("✅ Application submitted successfully!");
      setFullName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setResumeFile(null);
    } catch (err) {
      console.error(err);
      setStatusMsg("❌ Submit failed. Check Storage bucket + table columns.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 bg-gray-50">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
        <h1 className="text-3xl font-bold text-blue-900">Apply for Job</h1>

        {/* Job header */}
        {loadingJob ? (
          <p className="mt-3 text-gray-600">Loading job details...</p>
        ) : job ? (
          <div className="mt-3 text-gray-800">
            <p className="text-xl font-semibold">{job.title}</p>
            <p className="text-sm text-gray-600">{job.company}</p>
            <p className="text-sm text-gray-600">
              {job.location} • {job.job_type}
            </p>
          </div>
        ) : (
          <p className="mt-3 text-red-600">Job not found.</p>
        )}

        {/* Back link */}
        <div className="mt-4">
          <Link to="/job-listings" className="text-blue-700 underline">
            Back to Jobs
          </Link>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Full Name *
            </label>
            <input
              className="mt-1 w-full p-3 border rounded-lg"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Phone *
            </label>
            <input
              className="mt-1 w-full p-3 border rounded-lg"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Your phone number"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Email *
            </label>
            <input
              type="email"
              className="mt-1 w-full p-3 border rounded-lg"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Message
            </label>
            <textarea
              className="mt-1 w-full p-3 border rounded-lg min-h-[120px]"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Anything you want to add..."
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Upload Resume * (PDF/DOC)
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="mt-2 w-full"
              onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
              required
            />
          </div>

          {statusMsg && (
            <p className="text-sm font-semibold text-gray-700">{statusMsg}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Application"}
          </button>
        </form>
      </div>
    </div>
  );
}
