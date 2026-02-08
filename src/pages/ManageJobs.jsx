import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { 
  LayoutDashboard, 
  Plus, 
  Search, 
  ArrowLeft, 
  LogOut, 
  Briefcase,
  Lock,
  Edit2,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Filter,
  X
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { useJobsData } from '@/hooks/useJobsData';
import EditJobModal from '@/components/EditJobModal';

const ManageJobs = () => {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  
  // Jobs Data Hook
  const { 
    loading, 
    fetchAllJobs, 
    addJob, 
    updateJob, 
    deleteJob, 
    toggleJobActive 
  } = useJobsData();

  // Component State
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  
  // Modals State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [jobToDelete, setJobToDelete] = useState(null);

  // New Job Form State
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    job_type: '',
    salary_range: '',
    description: '',
  });

  const { toast } = useToast();

  // Auth Check
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token === 'valid-admin-session') {
      setIsAuthenticated(true);
    }
  }, []);

  // Fetch Jobs on Auth
  useEffect(() => {
    if (isAuthenticated) {
      loadJobs();
    }
  }, [isAuthenticated]);

  const loadJobs = async () => {
    const data = await fetchAllJobs();
    if (data) setJobs(data);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      localStorage.setItem('adminToken', 'valid-admin-session');
      setIsAuthenticated(true);
      toast({ title: "Welcome back!", description: "Access granted." });
    } else {
      toast({ title: "Access Denied", description: "Incorrect password.", variant: "destructive" });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
    setPassword('');
  };

  // Create Job
  const handleCreateJob = async (e) => {
    e.preventDefault();
    if (!newJob.title || !newJob.company || !newJob.location || !newJob.job_type) {
      toast({ title: "Error", description: "Please fill all required fields", variant: "destructive" });
      return;
    }
    const result = await addJob(newJob);
    if (result) {
      setNewJob({ title: '', company: '', location: '', job_type: '', salary_range: '', description: '', about_company: '', });
      loadJobs();
    }
  };

  // Toggle Active
  const handleToggleActive = async (job) => {
    await toggleJobActive(job.id, job.is_active);
    loadJobs();
  };

  // Delete Job
  const confirmDelete = (job) => {
    setJobToDelete(job);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirmed = async () => {
    if (jobToDelete) {
      await deleteJob(jobToDelete.id);
      setIsDeleteModalOpen(false);
      setJobToDelete(null);
      loadJobs();
    }
  };

  // Edit Job
  const openEditModal = (job) => {
    setEditingJob(job);
    setIsEditModalOpen(true);
  };

  const handleUpdateJob = async (id, data) => {
    const result = await updateJob(id, data);
    if (result) {
      setIsEditModalOpen(false);
      setEditingJob(null);
      loadJobs();
    }
  };

  // Filtering
  const filteredJobs = jobs.filter(job => {
    const matchSearch = (job.title?.toLowerCase() || '').includes(search.toLowerCase()) || 
                        (job.company?.toLowerCase() || '').includes(search.toLowerCase());
    const matchType = !filterType || job.job_type === filterType;
    const matchLoc = !filterLocation || job.location === filterLocation;
    return matchSearch && matchType && matchLoc;
  });

  const uniqueTypes = [...new Set(jobs.map(j => j.job_type))].filter(Boolean);
  const uniqueLocations = [...new Set(jobs.map(j => j.location))].filter(Boolean);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <Helmet><title>Admin Login | CI</title></Helmet>
        <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
          <div className="mx-auto h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <Lock className="h-6 w-6 text-blue-800" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900">Admin Access</h2>
        </div>
        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md bg-white py-8 px-4 shadow-xl rounded-xl border border-gray-100">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                required 
              />
            </div>
            <button type="submit" className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-800 hover:bg-blue-900 focus:outline-none">Sign in</button>
          </form>
          <div className="mt-6 text-center">
            <Link to="/" className="text-sm font-medium text-blue-600 hover:text-blue-500">Back to Home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Helmet><title>Manage Jobs | CI</title></Helmet>

      {/* Header */}
      <header className="bg-blue-800 text-white shadow-lg sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-3">
            <LayoutDashboard className="w-8 h-8 text-orange-500" />
            <h1 className="text-2xl font-bold">Job Listings Admin</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/" className="text-sm bg-blue-900/50 px-3 py-2 rounded hover:bg-blue-700 flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Link>
            <Link
              to="/manage-applications"
              className="text-sm bg-white/10 px-3 py-2 rounded hover:bg-white/20 flex items-center font-semibold"
            >
              View Applications
            </Link>
            <button onClick={handleLogout} className="text-sm bg-orange-600 px-3 py-2 rounded hover:bg-orange-700 flex items-center font-bold">
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Add Job Form */}
        <section className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-blue-900 flex items-center">
                <Plus className="w-5 h-5 mr-2 text-orange-600" /> Add New Job
              </h2>
              <Link
                to="/manage-applications"
                className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 text-sm font-semibold"
              >
                View Applications
              </Link>
            </div>
          </div>
          <form onSubmit={handleCreateJob} className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase">Title *</label>
              <input 
                type="text" 
                value={newJob.title} 
                onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-blue-500" 
                placeholder="Job Title"
                required
              />
            </div>
            <div className="lg:col-span-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase">Company *</label>
              <input 
                type="text" 
                value={newJob.company} 
                onChange={(e) => setNewJob({...newJob, company: e.target.value})}
                className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-blue-500" 
                placeholder="Company Name"
                required
              />
            </div>
            <div className="lg:col-span-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase">Location *</label>
              <input 
                type="text" 
                value={newJob.location} 
                onChange={(e) => setNewJob({...newJob, location: e.target.value})}
                className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-blue-500" 
                placeholder="City, Country"
                required
              />
            </div>
            <div className="lg:col-span-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase">Type *</label>
              <select 
                value={newJob.job_type} 
                onChange={(e) => setNewJob({...newJob, job_type: e.target.value})}
                className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select Type</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Remote">Remote</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Freelance">Freelance</option>
              </select>
            </div>
            <div className="lg:col-span-1">
              <label className="block text-xs font-semibold text-gray-500 uppercase">Salary</label>
              <input 
                type="text" 
                value={newJob.salary_range} 
                onChange={(e) => setNewJob({...newJob, salary_range: e.target.value})}
                className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-blue-500" 
                placeholder="e.g. ₹10-20 LPA"
              />
            </div>
            <div className="lg:col-span-3">
              <label className="block text-xs font-semibold text-gray-500 uppercase">Description</label>
              <input 
                type="text" 
                value={newJob.description} 
                onChange={(e) => setNewJob({...newJob, description: e.target.value})}
                className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-blue-500" 
                placeholder="Short description of the role..."
              />
            </div>
            <div className="lg:col-span-4">
              <label className="block text-xs font-semibold text-gray-500 uppercase">About Company</label>
              <textarea
                value={newJob.about_company}
                onChange={(e) => setNewJob({ ...newJob, about_company: e.target.value })}
                className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-blue-500"
                placeholder="Write about the company..."
                rows={3}
              />
            </div>
            <div className="lg:col-span-4 text-right">
              <button 
                type="submit" 
                disabled={loading}
                className="px-6 py-2 bg-blue-900 text-white font-bold rounded hover:bg-blue-800 disabled:opacity-50"
              >
                {loading ? 'Adding...' : 'Add Job Listing'}
              </button>
            </div>
          </form>
        </section>

        {/* Filters & List */}
        <section className="space-y-4">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search jobs..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex gap-2">
              <select 
                value={filterType} 
                onChange={(e) => setFilterType(e.target.value)}
                className="border rounded-lg px-4 py-2 bg-white"
              >
                <option value="">All Types</option>
                {uniqueTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
              <select 
                value={filterLocation} 
                onChange={(e) => setFilterLocation(e.target.value)}
                className="border rounded-lg px-4 py-2 bg-white"
              >
                <option value="">All Locations</option>
                {uniqueLocations.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>

          {loading && jobs.length === 0 ? (
            <div className="text-center py-12 text-gray-500">Loading jobs...</div>
          ) : filteredJobs.length === 0 ? (
             <div className="text-center py-12 bg-white rounded-xl shadow-sm">
                <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No jobs found matching your criteria.</p>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredJobs.map(job => (
                <motion.div 
                  key={job.id} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`bg-white rounded-xl shadow-md overflow-hidden border-l-4 ${job.is_active ? 'border-green-500' : 'border-gray-300 opacity-75'}`}
                >
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-lg text-gray-900 line-clamp-1">{job.title}</h3>
                      <button 
                        onClick={() => handleToggleActive(job)}
                        className={`text-2xl transition-colors ${job.is_active ? 'text-green-500' : 'text-gray-400'}`}
                        title={job.is_active ? "Mark Inactive" : "Mark Active"}
                      >
                        {job.is_active ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8" />}
                      </button>
                    </div>
                    <p className="text-blue-800 font-medium text-sm mb-4">{job.company}</p>
                    
                    <div className="space-y-1 text-sm text-gray-600 mb-4">
                      <p><span className="font-semibold">Type:</span> {job.job_type}</p>
                      <p><span className="font-semibold">Loc:</span> {job.location}</p>
                      <p><span className="font-semibold">Salary:</span> {job.salary_range || 'N/A'}</p>
                    </div>
                    
                    <div className="flex gap-2 pt-4 border-t border-gray-100">
                      <button 
                        onClick={() => openEditModal(job)}
                        className="flex-1 flex items-center justify-center py-2 bg-blue-50 text-blue-700 rounded hover:bg-blue-100 transition-colors text-sm font-medium"
                      >
                        <Edit2 className="w-4 h-4 mr-2" /> Edit
                      </button>
                      <button 
                        onClick={() => confirmDelete(job)}
                        className="flex-1 flex items-center justify-center py-2 bg-red-50 text-red-700 rounded hover:bg-red-100 transition-colors text-sm font-medium"
                      >
                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Edit Modal */}
      <EditJobModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        job={editingJob} 
        onSave={handleUpdateJob} 
      />

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {isDeleteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2">Confirm Deletion</h3>
              <p className="text-gray-600 mb-6">Are you sure you want to delete <span className="font-semibold text-blue-900">{jobToDelete?.title}</span>? This action cannot be undone.</p>
              <div className="flex gap-3 justify-end">
                <button 
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="px-4 py-2 text-gray-600 font-semibold hover:bg-gray-100 rounded-lg"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleDeleteConfirmed}
                  className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 shadow-md"
                >
                  Delete Job
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ManageJobs;