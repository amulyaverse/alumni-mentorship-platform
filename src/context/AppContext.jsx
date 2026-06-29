import React, { createContext, useState, useEffect } from 'react';
import { initialMentors, initialPosts } from '../mockData';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [mentors] = useState(initialMentors);
  
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('bookingsData');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [forumPosts, setForumPosts] = useState(() => {
    const saved = localStorage.getItem('forumData');
    return saved ? JSON.parse(saved) : initialPosts;
  });

  useEffect(() => {
    localStorage.setItem('bookingsData', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('forumData', JSON.stringify(forumPosts));
  }, [forumPosts]);

  const addBooking = (booking) => {
    setBookings((prev) => [
      { id: Date.now().toString(), ...booking, status: 'Pending', createdAt: new Date().toISOString() },
      ...prev
    ]);
  };

  const addForumPost = (post) => {
    setForumPosts((prev) => [
      { id: Date.now().toString(), ...post, replies: [], timestamp: new Date().toISOString() },
      ...prev
    ]);
  };

  const addReply = (postId, reply) => {
    setForumPosts((prev) => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          replies: [...post.replies, { id: Date.now().toString(), ...reply, timestamp: new Date().toISOString() }]
        };
      }
      return post;
    }));
  };

  return (
    <AppContext.Provider value={{ mentors, bookings, addBooking, forumPosts, addForumPost, addReply }}>
      {children}
    </AppContext.Provider>
  );
};
