
import React, { useState } from 'react';
import { Search, CheckCircle2, Clock, XCircle, Loader2 } from 'lucide-react';
import { Lead } from '../types';

interface TrackStatusProps {
  leads: Lead[];
}

const TrackStatus: React.FC<TrackStatusProps> = ({ leads }) => {
  const [trackingId, setTrackingId] = useState('');
  const [result, setResult] = useState<Lead | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    setTimeout(() => {
      const found = leads.find(l => l.trackingId === trackingId.trim().toUpperCase());
      if (found) {
        setResult(found);
      } else {
        setError('Invalid Tracking ID. Please check your email or contact support.');
      }
      setLoading(false);
    }, 800);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'COMPLETED': return 'bg-green-500 text-white';
      case 'CANCELLED': return 'bg-red-500 text-white';
      default: return 'bg-blue-500 text-white';
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] pt-32 pb-20 px-6 font-sans">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 text-[10px] font-mono font-bold uppercase tracking-widest text-green-400 mb-6 rounded-full">
            Real-time Status
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-6 uppercase">
            Track Application
          </h1>
          <p className="text-white/50 text-lg font-mono tracking-tight max-w-xl mx-auto">
            Enter the unique tracking ID sent to your email to check the current progress of your service.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8 md:p-12 backdrop-blur-md">
          <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4 mb-8">
            <input 
              type="text" 
              placeholder="ENTER TRACKING ID (e.g. LSI-2024-X9Z)" 
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              className="flex-1 bg-black/50 border border-white/10 rounded-xl px-6 py-4 text-white font-mono placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-all uppercase"
            />
            <button 
              type="submit" 
              disabled={loading || !trackingId}
              className="bg-white text-black px-8 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Search size={20} />}
              <span>Track</span>
            </button>
          </form>

          {error && (
            <div className="p-6 bg-red-900/20 border border-red-900/50 rounded-xl text-red-200 flex items-center gap-4">
               <XCircle size={24} />
               <span>{error}</span>
            </div>
          )}

          {result && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="border-t border-white/10 pt-8 mt-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">{result.service}</h2>
                    <p className="text-white/50 font-mono text-xs">ID: {result.trackingId}</p>
                  </div>
                  <div className={`px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest ${getStatusColor(result.status)}`}>
                    {result.status.replace('_', ' ')}
                  </div>
                </div>

                <div className="space-y-8 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[2px] before:bg-white/10">
                   {/* Mock Timeline */}
                   <div className="relative pl-10">
                      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center border-4 border-[#020202]">
                         <CheckCircle2 size={12} className="text-black" />
                      </div>
                      <h4 className="text-white font-bold mb-1">Application Received</h4>
                      <p className="text-white/40 text-xs font-mono">{new Date(result.createdAt).toLocaleString()}</p>
                   </div>
                   
                   {(result.status === 'IN_PROGRESS' || result.status === 'DOCUMENTATION' || result.status === 'COMPLETED') && (
                     <div className="relative pl-10">
                        <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center border-4 border-[#020202]">
                           <Clock size={12} className="text-black" />
                        </div>
                        <h4 className="text-white font-bold mb-1">Processing & Verification</h4>
                        <p className="text-white/40 text-xs font-mono">Our experts are working on it.</p>
                     </div>
                   )}

                   {result.status === 'COMPLETED' && (
                     <div className="relative pl-10">
                        <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center border-4 border-[#020202]">
                           <CheckCircle2 size={12} className="text-black" />
                        </div>
                        <h4 className="text-white font-bold mb-1">Completed & Delivered</h4>
                        <p className="text-white/40 text-xs font-mono">Check your email for documents.</p>
                     </div>
                   )}
                </div>

                <div className="mt-12 p-6 bg-white/5 rounded-xl border border-white/10 text-center">
                   <p className="text-white/60 text-sm mb-2">Need urgent help?</p>
                   <p className="text-white font-bold">Support is available 10:00 AM - 7:00 PM</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrackStatus;
