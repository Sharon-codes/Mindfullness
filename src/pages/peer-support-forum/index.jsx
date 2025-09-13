import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ForumHeader from './components/ForumHeader';
import ThreadList from './components/ThreadList';
import CreatePostModal from './components/CreatePostModal';
import ForumStats from './components/ForumStats';

const PeerSupportForum = () => {
  // No admin sidebar here for a calmer layout
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [threads, setThreads] = useState([]);
  const [filteredThreads, setFilteredThreads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    activeThreads: 0,
    totalMembers: 0,
    helpfulResponses: 0,
    onlineUsers: 0
  });

  const navigate = useNavigate();

  // Mock data for forum threads
  const mockThreads = [
    {
      id: 1,
      title: "Struggling with exam anxiety - any tips that actually work?",
      preview: "I have my finals coming up next week and I\'m getting really anxious. My heart races every time I think about studying. Has anyone found techniques that actually help?",
      author: "AnonymousStudent_847",
      topic: "anxiety",
      tags: ["exams", "anxiety", "study-tips", "finals"],
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      lastReply: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      replyCount: 12,
      upvotes: 8,
      views: 45,
      isPinned: true,
      isUpvoted: false
    },
    {
      id: 2,
      title: "Feeling overwhelmed with course load - how do you manage?",
      preview: "I'm taking 6 courses this semester and working part-time. I feel like I'm drowning and can't keep up with everything. How do other students balance it all?",
      author: "StressedButTrying_23",
      topic: "academic-stress",
      tags: ["time-management", "workload", "balance"],
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      lastReply: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
      replyCount: 18,
      upvotes: 15,
      views: 78,
      isPinned: false,
      isUpvoted: true
    },
    {
      id: 3,
      title: "Roommate conflicts affecting my mental health",
      preview: "My roommate and I have very different lifestyles and it's creating a lot of tension. I dread going back to my dorm room. Anyone dealt with similar situations?",
      author: "QuietStudent_91",
      topic: "relationships",
      tags: ["roommate", "conflict", "living-situation"],
      createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
      lastReply: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      replyCount: 9,
      upvotes: 6,
      views: 34,
      isPinned: false,
      isUpvoted: false
    },
    {
      id: 4,
      title: "Sleep schedule completely messed up - need advice",
      preview: "I\'ve been staying up until 3-4 AM and sleeping until noon. It\'s affecting my classes and I feel tired all the time. How can I fix this?",
      author: "NightOwl_456",
      topic: "sleep",
      tags: ["sleep", "schedule", "insomnia", "tired"],
      createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
      lastReply: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      replyCount: 14,
      upvotes: 11,
      views: 56,
      isPinned: false,
      isUpvoted: false
    },
    {
      id: 5,
      title: "Imposter syndrome in competitive program",
      preview: "I'm in a highly competitive program and constantly feel like I don't belong here. Everyone seems so much smarter and more capable than me.",
      author: "DoubtingMyself_78",
      topic: "academic-stress",
      tags: ["imposter-syndrome", "confidence", "competitive"],
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      lastReply: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      replyCount: 22,
      upvotes: 19,
      views: 89,
      isPinned: false,
      isUpvoted: true
    },
    {
      id: 6,
      title: "Missing home and family - homesickness tips?",
      preview: "This is my first year away from home and I\'m really struggling with homesickness. I miss my family and friends back home so much it hurts.",
      author: "FarFromHome_12",
      topic: "social",
      tags: ["homesickness", "family", "first-year"],
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      lastReply: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
      replyCount: 16,
      upvotes: 13,
      views: 67,
      isPinned: false,
      isUpvoted: false
    },
    {
      id: 7,
      title: "Social anxiety making it hard to make friends",
      preview: "I want to make friends but I get so anxious in social situations. I end up avoiding events and staying in my room. How do I break this cycle?",
      author: "ShyButTrying_34",
      topic: "social",
      tags: ["social-anxiety", "friends", "isolation"],
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      lastReply: new Date(Date.now() - 10 * 60 * 60 * 1000), // 10 hours ago
      replyCount: 25,
      upvotes: 21,
      views: 102,
      isPinned: true,
      isUpvoted: false
    },
    {
      id: 8,
      title: "Dealing with perfectionism and burnout",
      preview: "I set impossibly high standards for myself and when I can't meet them, I feel like a complete failure. This cycle is exhausting me.",
      author: "PerfectionistStruggles_56",
      topic: "general",
      tags: ["perfectionism", "burnout", "self-care"],
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
      lastReply: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
      replyCount: 19,
      upvotes: 17,
      views: 73,
      isPinned: false,
      isUpvoted: true
    }
  ];

  const mockStats = {
    activeThreads: 156,
    totalMembers: 2847,
    helpfulResponses: 1923,
    onlineUsers: 47
  };

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setThreads(mockThreads);
      setStats(mockStats);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Filter threads based on search and topic
    let filtered = threads;

    if (searchQuery) {
      const query = searchQuery?.toLowerCase();
      filtered = filtered?.filter(thread =>
        thread?.title?.toLowerCase()?.includes(query) ||
        thread?.preview?.toLowerCase()?.includes(query) ||
        thread?.tags?.some(tag => tag?.toLowerCase()?.includes(query))
      );
    }

    if (selectedTopic !== 'all') {
      filtered = filtered?.filter(thread => thread?.topic === selectedTopic);
    }

    setFilteredThreads(filtered);
  }, [threads, searchQuery, selectedTopic]);

  const handleThreadClick = (threadId) => {
    console.log('Opening thread:', threadId);
    // In a real app, this would navigate to the thread detail page
  };

  const handleUpvote = (threadId) => {
    setThreads(prev => prev?.map(thread => {
      if (thread?.id === threadId) {
        return {
          ...thread,
          isUpvoted: !thread?.isUpvoted,
          upvotes: thread?.isUpvoted ? thread?.upvotes - 1 : thread?.upvotes + 1
        };
      }
      return thread;
    }));
  };

  const handleReport = (threadId, reason) => {
    console.log('Reporting thread:', threadId, 'Reason:', reason);
    // In a real app, this would send the report to moderators
  };

  const handleCreatePost = (postData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newThread = {
          id: threads.length + 1,
          title: postData.title,
          preview: postData.content.substring(0, 150) + '...',
          author: `AnonymousUser_${Math.floor(Math.random() * 1000)}`,
          topic: postData.topic,
          tags: postData.tags,
          createdAt: new Date(),
          lastReply: null,
          replyCount: 0,
          upvotes: 0,
          views: 1,
          isPinned: false,
          isUpvoted: false
        };

        setThreads(prev => [newThread, ...prev]);
        setStats(prev => ({ ...prev, activeThreads: prev.activeThreads + 1 }));
        resolve();
      }, 1000);
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-5xl mx-auto">
          <ForumHeader
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedTopic={selectedTopic}
            onTopicChange={setSelectedTopic}
            onCreatePost={() => setShowCreateModal(true)}
            totalThreads={stats?.activeThreads}
            activeUsers={stats?.onlineUsers}
          />

          <div className="p-6">
            <ForumStats stats={stats} />
            
            <ThreadList
              threads={filteredThreads}
              loading={loading}
              onThreadClick={handleThreadClick}
              onUpvote={handleUpvote}
              onReport={handleReport}
              searchQuery={searchQuery}
              selectedTopic={selectedTopic}
            />
          </div>
        </div>
      </main>
      <CreatePostModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreatePost}
      />
    </div>
  );
};

export default PeerSupportForum;