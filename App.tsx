
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.tsx';
import Home from './pages/Home.tsx';
import About from './pages/About.tsx';
import ServicesOverview from './pages/ServicesOverview.tsx';
import ServiceDetail from './pages/ServiceDetail.tsx';
import Pricing from './pages/Pricing.tsx';
import Contact from './pages/Contact.tsx';
import ApplicationLicense from './pages/ApplicationLicense.tsx';
import ApplicationRenewal from './pages/ApplicationRenewal.tsx';
import Disclaimer from './pages/Disclaimer.tsx';
import Terms from './pages/Terms.tsx';
import Privacy from './pages/Privacy.tsx';
import RefundPolicy from './pages/RefundPolicy.tsx';
import Compliance from './pages/Compliance.tsx';
import Login from './pages/Login.tsx';
import Dashboard from './pages/Dashboard.tsx';
import ThankYou from './pages/ThankYou.tsx';
import TrackStatus from './pages/TrackStatus.tsx';
import { Lead, User } from './types.ts';
import { MOCK_LEADS, MOCK_USERS } from './constants.tsx';
import { leadsService } from './services/leadsService';

const App: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('lsi_leads');
    // Ensure mock leads have tracking IDs if loaded from mock
    const initialLeads = saved ? JSON.parse(saved) : MOCK_LEADS;
    return initialLeads.map((l: any) => ({
        ...l, 
        trackingId: l.trackingId || `LSI-${new Date().getFullYear()}-${Math.floor(Math.random()*1000)}`
    }));
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('lsi_users');
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });

  useEffect(() => {
    localStorage.setItem('lsi_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('lsi_users', JSON.stringify(users));
  }, [users]);

  // Generate unique tracking ID
  const generateTrackingId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `LSI-${new Date().getFullYear()}-${result}`;
  };

  const addLead = (newLead: Omit<Lead, 'id' | 'status' | 'createdAt' | 'updatedAt' | 'trackingId'>) => {
    const trackingId = generateTrackingId();
    const lead: Lead = {
      ...newLead,
      id: `l-${Date.now()}`,
      trackingId,
      status: 'NEW',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    setLeads(prev => [lead, ...prev]);
    void leadsService.addLead({
      name: newLead.name,
      email: newLead.email,
      phone: newLead.phone,
      service: newLead.service,
      packageType: 'Website Form',
    });

    // Simulate sending email
    setTimeout(() => {
        alert(`📧 EMAIL SENT TO: ${newLead.email}\n\nSubject: Application Received\n\nDear ${newLead.name},\nYour Tracking ID is: ${trackingId}.\nUse this to track your status on our portal.\n\nOur team will contact you shortly.`);
    }, 1000);
  };

  const updateLead = (updatedLead: Lead) => {
    setLeads(prev => prev.map(l => l.id === updatedLead.id ? updatedLead : l));
  };

  const addUser = (newUser: Omit<User, 'id'>) => {
    const user: User = { ...newUser, id: `u-${Date.now()}` };
    setUsers(prev => [...prev, user]);
  };

  const removeUser = (userId: string) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    setLeads(prev => prev.map(l => l.assignedTo === userId ? { ...l, assignedTo: undefined } : l));
  };

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home onFormSubmit={addLead} />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesOverview />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/apply-license" element={<ApplicationLicense onFormSubmit={addLead} />} />
          <Route path="/renew-license" element={<ApplicationRenewal onFormSubmit={addLead} />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact onFormSubmit={addLead} />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/login" element={<Login />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/track" element={<TrackStatus leads={leads} />} />
          <Route 
            path="/dashboard" 
            element={
              <Dashboard 
                globalLeads={leads} 
                onUpdateLead={updateLead} 
                globalUsers={users}
                onAddUser={addUser}
                onRemoveUser={removeUser}
              />
            } 
          />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
