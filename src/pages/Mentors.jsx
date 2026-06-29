import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Search, Briefcase, Clock, Calendar, CheckCircle } from 'lucide-react';

const Mentors = () => {
  const { mentors, addBooking } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [message, setMessage] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const filteredMentors = mentors.filter(mentor => 
    mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.domain.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBooking = (e) => {
    e.preventDefault();
    if (!selectedSlot) return;
    
    addBooking({
      mentorId: selectedMentor.id,
      selectedSlot,
      message,
    });
    
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedMentor(null);
      setSelectedSlot('');
      setMessage('');
    }, 2000);
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1>Find a Mentor</h1>
          <p className="mt-2">Connect with alumni who can help guide your career path.</p>
        </div>
        <div className="input-group" style={{ marginBottom: 0, width: '300px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-secondary)' }} />
            <input 
              type="text" 
              className="input-field" 
              placeholder="Search by name or domain..." 
              style={{ paddingLeft: '40px' }}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-6" style={{ flexWrap: 'wrap' }}>
        {filteredMentors.map(mentor => (
          <div key={mentor.id} className="glass-card" style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column' }}>
            <div className="flex items-center gap-4 mb-4">
              <img src={mentor.avatar} alt={mentor.name} style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent-color)' }} />
              <div>
                <h3 className="font-bold">{mentor.name}</h3>
                <p className="text-sm text-gradient">{mentor.company}</p>
              </div>
            </div>
            
            <div className="flex" style={{ flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              <div className="flex items-center gap-2 text-sm">
                <Briefcase size={16} className="text-secondary" />
                <span>{mentor.domain}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock size={16} className="text-secondary" />
                <span>{mentor.experience}</span>
              </div>
            </div>
            
            <p className="text-sm mb-6" style={{ flex: 1 }}>{mentor.bio}</p>
            
            <button 
              className="btn btn-primary w-full"
              onClick={() => setSelectedMentor(mentor)}
            >
              <Calendar size={18} />
              Book Session
            </button>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedMentor && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
        }}>
          <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '500px', padding: '32px' }}>
            {bookingSuccess ? (
              <div className="text-center py-8">
                <CheckCircle size={48} className="text-success mx-auto mb-4" style={{ color: 'var(--success-color)', margin: '0 auto 16px' }} />
                <h2 className="mb-2">Booking Requested!</h2>
                <p>Your session request with {selectedMentor.name} has been sent.</p>
              </div>
            ) : (
              <>
                <h2 className="mb-6">Book with {selectedMentor.name}</h2>
                <form onSubmit={handleBooking}>
                  <div className="input-group">
                    <label className="input-label">Select Availability</label>
                    <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                      {selectedMentor.availability.map(slot => (
                        <div 
                          key={slot}
                          onClick={() => setSelectedSlot(slot)}
                          className={`glass-panel cursor-pointer text-sm`}
                          style={{ 
                            padding: '10px 16px', 
                            cursor: 'pointer',
                            border: selectedSlot === slot ? '1px solid var(--accent-color)' : '1px solid var(--border-color)',
                            background: selectedSlot === slot ? 'var(--accent-glow)' : 'var(--surface-color)'
                          }}
                        >
                          {slot}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="input-group mt-4">
                    <label className="input-label">Message (Optional)</label>
                    <textarea 
                      className="input-field" 
                      placeholder="What would you like to discuss?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    ></textarea>
                  </div>
                  
                  <div className="flex gap-4 mt-6 justify-end">
                    <button type="button" className="btn btn-outline" onClick={() => { setSelectedMentor(null); setSelectedSlot(''); }}>Cancel</button>
                    <button type="submit" className="btn btn-primary" disabled={!selectedSlot}>Request Session</button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Mentors;
