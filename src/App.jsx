
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutUs from './pages/AboutUs';
import Services from './pages/Services';
import Clients from './pages/Clients';
import ContactUs from './pages/ContactUs';
import JobListings from './pages/JobListings';
import ManageJobs from './pages/ManageJobs';
import ApplyJob from "./pages/ApplyJob";
import ManageApplications from "./pages/ManageApplications";



function App() {
    return (
        <Router>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen">
                <Navigation />
                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/about" element={<AboutUs />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/clients" element={<Clients />} />
                        <Route path="/contact" element={<ContactUs />} />
                        <Route path="/jobs" element={<JobListings />} />
                        <Route path="/manage-jobs" element={<ManageJobs />} />
                        <Route path="/apply/:jobId" element={<ApplyJob />} />
                        <Route path="/manage-applications" element={<ManageApplications />} />
                        <Route path="/clients" element={<Clients />} />


                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
