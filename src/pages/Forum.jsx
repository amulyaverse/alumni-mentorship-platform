import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { MessageSquare, Plus, Send } from 'lucide-react';

const Forum = () => {
  const { forumPosts, addForumPost, addReply } = useContext(AppContext);
  const [showNewPost, setShowNewPost] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [replyContent, setReplyContent] = useState('');
  const [activeReplyPost, setActiveReplyPost] = useState(null);

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    
    addForumPost({
      author: 'Student', // mock current user
      title: newTitle,
      content: newContent
    });
    
    setNewTitle('');
    setNewContent('');
    setShowNewPost(false);
  };

  const handleReplySubmit = (postId) => {
    if (!replyContent.trim()) return;
    
    addReply(postId, {
      author: 'Student', // mock current user
      content: replyContent
    });
    
    setReplyContent('');
    setActiveReplyPost(null);
  };

  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div>
          <h1>Discussion Forum</h1>
          <p className="mt-2">Ask questions, share experiences, and connect with the community.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowNewPost(true)}>
          <Plus size={18} />
          New Topic
        </button>
      </div>

      {showNewPost && (
        <div className="glass-card mb-6 animate-fade-in">
          <h3 className="mb-4">Create New Topic</h3>
          <form onSubmit={handlePostSubmit}>
            <div className="input-group">
              <label className="input-label">Title</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="What's on your mind?"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label className="input-label">Details</label>
              <textarea 
                className="input-field" 
                placeholder="Provide more details..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
              ></textarea>
            </div>
            <div className="flex justify-end gap-4 mt-4">
              <button type="button" className="btn btn-outline" onClick={() => setShowNewPost(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={!newTitle || !newContent}>Post Topic</button>
            </div>
          </form>
        </div>
      )}

      <div className="flex" style={{ flexDirection: 'column', gap: '24px' }}>
        {forumPosts.map(post => (
          <div key={post.id} className="glass-card" style={{ padding: '0' }}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)' }}>
              <h3 className="text-xl mb-2">{post.title}</h3>
              <p className="text-sm text-secondary mb-4">Posted by <span className="text-primary font-bold">{post.author}</span> • {new Date(post.timestamp).toLocaleDateString()}</p>
              <p>{post.content}</p>
            </div>
            
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '24px', borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px' }}>
              <h4 className="flex items-center gap-2 mb-4 text-sm font-bold text-secondary">
                <MessageSquare size={16} />
                {post.replies.length} Replies
              </h4>
              
              <div className="flex" style={{ flexDirection: 'column', gap: '16px' }}>
                {post.replies.map(reply => (
                  <div key={reply.id} className="glass-panel" style={{ padding: '16px' }}>
                    <p className="text-sm font-bold mb-2">{reply.author} <span className="text-xs text-secondary font-normal ml-2">{new Date(reply.timestamp).toLocaleDateString()}</span></p>
                    <p className="text-sm">{reply.content}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-6">
                {activeReplyPost === post.id ? (
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      className="input-field" 
                      placeholder="Write a reply..."
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleReplySubmit(post.id)}
                    />
                    <button className="btn btn-primary" onClick={() => handleReplySubmit(post.id)}>
                      <Send size={18} />
                    </button>
                  </div>
                ) : (
                  <button className="btn btn-outline text-sm" onClick={() => setActiveReplyPost(post.id)}>
                    Reply to this topic
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forum;
