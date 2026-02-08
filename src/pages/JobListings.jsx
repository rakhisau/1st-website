import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Briefcase, DollarSign, Filter } from 'lucide-react';
import { useJobsData } from '@/hooks/useJobsData';

const JobListings = () => {
  const { fetchPublicJobs, loading } = useJobsData();
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterLocation, setFilterLocation] = useState('');

  useEffect(() => {
    const loadJobs = async () => {
      const data = await fetchPublicJobs();
      if (data) setJobs(data);
    };
    loadJobs();
  }, [fetchPublicJobs]);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      (job.title?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (job.company?.toLowerCase() || '').includes(searchTerm.toLowerCase());
    const matchesType = !filterType || job.job_type === filterType;
    const matchesLocation = !filterLocation || job.location === filterLocation;
    return matchesSearch && matchesType && matchesLocation;
  });

  const uniqueTypes = [...new Set(jobs.map((job) => job.job_type))].filter(Boolean);
  const uniqueLocations = [...new Set(jobs.map((job) => job.location))].filter(Boolean);

  const JobSkeleton = () => (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
      <div className="space-y-3 mb-6">
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      </div>
      <div className="h-10 bg-gray-200 rounded w-full"></div>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Job Listings | CI - Grow with Trust</title>
        <meta
          name="description"
          content="Browse our latest active job opportunities. Find your perfect career match with CI."
        />
      </Helmet>

      <div className="pt-20 min-h-screen flex flex-col">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-4xl mx-auto"
            >
              <h1 className="text-4xl sm:text-5xl font-bold mb-6">Current Openings</h1>
              <p className="text-xl text-blue-100">
                Discover your next opportunity from our curated list of active jobs.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 bg-white border-b border-gray-200 sticky top-16 sm:top-20 z-20 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search title or company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all"
                />
              </div>
              <div className="relative">
                 <Briefcase className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent appearance-none cursor-pointer"
                >
                  <option value="">All Job Types</option>
                  {uniqueTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div className="relative">
                 <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={filterLocation}
                  onChange={(e) => setFilterLocation(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-transparent appearance-none cursor-pointer"
                >
                  <option value="">All Locations</option>
                  {uniqueLocations.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Job Listings Grid */}
        <section className="py-12 bg-gray-50 flex-grow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((n) => <JobSkeleton key={n} />)}
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="text-center py-20">
                <div className="bg-white p-8 rounded-full inline-block mb-4 shadow-sm">
                   <Search className="w-12 h-12 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No jobs found</h3>
                <p className="text-gray-600">Try adjusting your search or filters to find what you're looking for.</p>
                <button 
                  onClick={() => {setSearchTerm(''); setFilterType(''); setFilterLocation('');}}
                  className="mt-6 text-orange-600 font-semibold hover:text-orange-700 underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 flex flex-col h-full"
                  >
                    <div className="p-6 flex-grow">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-blue-900 mb-1 line-clamp-1" title={job.title}>{job.title}</h3>
                          <p className="text-orange-600 font-semibold text-sm">{job.company}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center text-gray-600 text-sm">
                          <MapPin className="w-4 h-4 mr-2 text-blue-500" />
                          {job.location}
                        </div>
                        <div className="flex items-center text-gray-600 text-sm">
                          <Briefcase className="w-4 h-4 mr-2 text-blue-500" />
                          {job.job_type}
                        </div>
                        {job.salary_range && (
                          <div className="flex items-center text-gray-600 text-sm">
                            <DollarSign className="w-4 h-4 mr-2 text-blue-500" />
                            {job.salary_range}
                          </div>
                        )}
                      </div>

                      {job.description && (
                        <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
                          {job.description}
                        </p>
                      )}
                    </div>
                    
                    <div className="p-6 pt-0 mt-auto">
                      <Link
                        to={`/apply/${job.id}`}
                        className="block w-full py-3 bg-blue-900 text-white font-semibold rounded-lg hover:bg-blue-800 transition-colors text-center shadow-md hover:shadow-lg"
                      >
                        Apply Now
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export default JobListings;