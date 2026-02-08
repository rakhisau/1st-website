import React, { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { Search, Download, ArrowLeft, RefreshCw } from "lucide-react";
import { supabase } from "@/lib/customSupabaseClient";

export default function ManageApplications() {
  const [loading, setLoading] = useState(false);
  const [apps, setApps] = useState([]);
  const [search, setSearch] = useState("");

  const loadApplications = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("job_applications")
      .select("id, job_id, full_name, phone, email, message, created_at, resume_url")
      .order("created_at", { ascending: false });

    setLoading(false);

    if (error) {
      console.error("Fetch applications error:", error);
      alert(error.message);
      return;
    }

    setApps(data || []);
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return apps;

    return apps.filter((a) => {
      return (
        String(a.id || "").toLowerCase().includes(q) ||
        String(a.job_id || "").toLowerCase().includes(q) ||
        (a.full_name || "").toLowerCase().includes(q) ||
        (a.phone || "").toLowerCase().includes(q) ||
        (a.email || "").toLowerCase().includes(q)
      );
    });
  }, [apps, search]);

  return (
    <div className="min-h-screen pt-24 bg-gray-50">
      <Helmet>
        <title>Manage Applications | CI</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-blue-900">Job Applications</h1>
            <p className="text-sm text-gray-600">
              Total: <b>{apps.length}</b>
            </p>
          </div>

          <div className="flex gap-2">
            <Link
              to="/manage-jobs"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border hover:bg-gray-50"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Admin
            </Link>

            <button
              onClick={loadApplications}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-900 text-white hover:bg-blue-800"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        </div>

        <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div className="relative w-full md:max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email, phone, job id..."
                className="w-full pl-9 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {loading ? (
              <span className="text-sm text-gray-500">Loading...</span>
            ) : (
              <span className="text-sm text-gray-600">
                Showing <b>{filtered.length}</b> results
              </span>
            )}
          </div>

          <div className="overflow-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="text-left px-4 py-3">Date</th>
                  <th className="text-left px-4 py-3">Applicant</th>
                  <th className="text-left px-4 py-3">Job ID</th>
                  <th className="text-left px-4 py-3">Contact</th>
                  <th className="text-left px-4 py-3">Message</th>
                  <th className="text-left px-4 py-3">Resume</th>
                </tr>
              </thead>

              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td className="px-4 py-6 text-center text-gray-500" colSpan={6}>
                      No applications found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((a) => (
                    <tr key={a.id} className="border-t">
                      <td className="px-4 py-3 whitespace-nowrap">
                        {a.created_at ? new Date(a.created_at).toLocaleString() : "-"}
                      </td>

                      <td className="px-4 py-3">
                        <div className="font-semibold text-gray-900">{a.full_name}</div>
                        <div className="text-xs text-gray-500">App ID: {a.id}</div>
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap">{a.job_id}</td>

                      <td className="px-4 py-3">
                        <div>{a.email}</div>
                        <div className="text-gray-600">{a.phone}</div>
                      </td>

                      <td className="px-4 py-3 max-w-md">
                        <div className="text-gray-700 line-clamp-3">
                          {a.message || "-"}
                        </div>
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap">
                        {a.resume_url ? (
                          <a
                            href={a.resume_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-green-50 text-green-700 hover:bg-green-100"
                          >
                            <Download className="w-4 h-4" />
                            Download
                          </a>
                        ) : (
                          <span className="text-gray-400">No file</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 text-sm text-gray-500">
          Tip: This page reads from Supabase table <b>job_applications</b>.
        </div>
      </div>
    </div>
  );
}
