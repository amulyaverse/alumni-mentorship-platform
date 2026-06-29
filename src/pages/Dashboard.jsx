import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Calendar, MessageSquare, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { bookings, mentors, forumPosts } = useContext(AppContext);

  const pendingBookings = bookings.filter(b => b.status === 'Pending');
  const upcomingBookings = bookings.filter(b => b.status === 'Confirmed');

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1>Welcome back, Student!</h1>
          <p className="mt-2">Here is what's happening with your mentorship journey today.</p>
        </div>
      </div>

      <div className="flex gap-6 mb-6" style={{ flexWrap: 'wrap' }}>
        <div className="glass-card" style={{ flex: '1 1 300px' }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="glass-panel p-3" style={{ padding: '12px', borderRadius: '12px' }}>
              <Calendar className="text-gradient" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold">{pendingBookings.length}</h3>
              <p className="text-sm">Pending Requests</p>
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ flex: '1 1 300px' }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="glass-panel p-3" style={{ padding: '12px', borderRadius: '12px' }}>
              <Clock className="text-gradient" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold">{upcomingBookings.length}</h3>
              <p className="text-sm">Upcoming Sessions</p>
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ flex: '1 1 300px' }}>
          <div className="flex items-center gap-4 mb-4">
            <div className="glass-panel p-3" style={{ padding: '12px', borderRadius: '12px' }}>
              <MessageSquare className="text-gradient" size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold">{forumPosts.length}</h3>
              <p className="text-sm">Forum Discussions</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-6" style={{ flexWrap: 'wrap' }}>
        <div className="glass-card" style={{ flex: '2 1 500px' }}>
          <div className="flex justify-between items-center mb-4">
            <h3>Recent Bookings</h3>
            <Link to="/mentors" className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '12px' }}>Book New</Link>
          </div>
          
          {bookings.length === 0 ? (
            <div className="text-center py-8" style={{ padding: '40px 0' }}>
              <p>You haven't made any booking requests yet.</p>
            </div>
          ) : (
            <div className="flex" style={{ flexDirection: 'column', gap: '12px' }}>
              {bookings.slice(0, 3).map(booking => {
                const mentor = mentors.find(m => m.id === booking.mentorId);
                return (
                  <div key={booking.id} className="glass-panel" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="flex items-center gap-3">
                      <img src={mentor?.avatar} alt={mentor?.name} style={{ width: '40px', height: '40px', borderRadius: '50%' }} />
                      <div>
                        <h4 className="text-sm font-bold">{mentor?.name}</h4>
                        <p className="text-xs">{booking.selectedSlot}</p>
                      </div>
                    </div>
                    <span className={`badge ${booking.status === 'Pending' ? 'warning' : 'success'}`}>{booking.status}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="glass-card" style={{ flex: '1 1 300px' }}>
          <div className="flex justify-between items-center mb-4">
            <h3>Active Discussions</h3>
            <Link to="/forum" className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '12px' }}>View All</Link>
          </div>
          
          <div className="flex" style={{ flexDirection: 'column', gap: '12px' }}>
            {forumPosts.slice(0, 3).map(post => (
              <div key={post.id} className="glass-panel" style={{ padding: '16px' }}>
                <h4 className="text-sm font-bold mb-1" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{post.title}</h4>
                <p className="text-xs mb-2">by {post.author}</p>
                <div className="flex items-center gap-1 text-xs text-secondary">
                  <MessageSquare size={12} />
                  <span>{post.replies.length} replies</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
