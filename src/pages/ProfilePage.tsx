import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Settings, Bookmark, FileCode, MessageSquare, Calendar, MapPin, Star,
  GitPullRequest, Award, TrendingUp, Sun, Moon, Monitor
} from 'lucide-react';
import { clsx } from 'clsx';
import { Button, Card, Badge, Avatar } from '../components/ui';
import { mockUsers, mockRepositories, mockBookmarkCollections } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

const tabs = [
  { id: 'activity', label: 'Activity', icon: TrendingUp },
  { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark },
  { id: 'repositories', label: 'Repositories', icon: FileCode },
  { id: 'discussions', label: 'Discussions', icon: MessageSquare },
];

export function ProfilePage() {
  const user = mockUsers[0];
  const [activeTab, setActiveTab] = useState('activity');
  const { theme, setTheme } = useTheme();

  const stats = [
    { label: 'Repositories', value: user.repositories, icon: FileCode },
    { label: 'Contributions', value: user.contributions, icon: GitPullRequest },
    { label: 'Accepted PRs', value: user.acceptedPRs, icon: Award },
    { label: 'Reputation', value: user.reputation.toLocaleString(), icon: Star },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pt-16">
      <div className="bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Avatar src={user.avatar} alt={user.username} size="2xl" />

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
                  {user.username}
                </h1>
                {user.githubUrl && (
                  <a href={user.githubUrl} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                )}
              </div>
              <p className="text-neutral-600 dark:text-neutral-400 mb-4">{user.bio}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500 dark:text-neutral-400">
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />Joined {new Date(user.createdAt).toLocaleDateString()}</span>
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />San Francisco, CA</span>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <Button variant="primary" className="w-full">
                <Settings className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
              {/* Displaying Theme Toggle Options */}
              <div className="flex bg-neutral-100 dark:bg-neutral-800 rounded-lg p-1">
                <button
                  onClick={() => setTheme('light')}
                  className={clsx('flex-1 p-2 rounded-md flex justify-center items-center', theme === 'light' ? 'bg-white dark:bg-neutral-700 shadow' : 'text-neutral-500')}
                >
                  <Sun className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setTheme('dark')}
                  className={clsx('flex-1 p-2 rounded-md flex justify-center items-center', theme === 'dark' ? 'bg-white dark:bg-neutral-700 shadow' : 'text-neutral-500')}
                >
                  <Moon className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setTheme('system')}
                  className={clsx('flex-1 p-2 rounded-md flex justify-center items-center', theme === 'system' ? 'bg-white dark:bg-neutral-700 shadow' : 'text-neutral-500')}
                >
                  <Monitor className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-neutral-200 dark:border-neutral-800">
            {stats.map((stat) => (
              <Card key={stat.label} variant="default" padding="md">
                <stat.icon className="w-5 h-5 text-primary-500 mb-2" />
                <div className="text-2xl font-bold text-neutral-900 dark:text-white">{stat.value}</div>
                <div className="text-sm text-neutral-500 dark:text-neutral-400">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1 overflow-x-auto py-2 no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={clsx(
                  'flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap',
                  activeTab === tab.id
                    ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'activity' && <ActivityTab />}
        {activeTab === 'bookmarks' && <BookmarksTab />}
        {activeTab === 'repositories' && <RepositoriesTab />}
        {activeTab === 'discussions' && <DiscussionsTab />}
      </div>
    </div>
  );
}

// NOTE: Sub-components below (ActivityTab, BookmarksTab, RepositoriesTab, DiscussionsTab) remain exactly the same as provided.
function ActivityTab() {
  const activities = [
    { type: 'pr', title: 'Merged pull request #234 in tensorflow/tensorflow', time: '2 hours ago' },
    { type: 'star', title: 'Starred vercel/next.js', time: '5 hours ago' },
    { type: 'issue', title: 'Opened issue in facebook/react', time: '1 day ago' },
    { type: 'commit', title: 'Pushed 3 commits to rust-lang/rust', time: '2 days ago' },
    { type: 'comment', title: 'Commented on discussion in tailwindlabs/tailwindcss', time: '3 days ago' },
  ];

  return (
    <div className="space-y-4">
      {activities.map((activity, i) => (
        <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
          <Card variant="default" padding="md">
            <div className="flex items-center gap-4">
              <div className={clsx(
                'w-10 h-10 rounded-lg flex items-center justify-center',
                activity.type === 'pr' && 'bg-success-100 dark:bg-success-900/30',
                activity.type === 'star' && 'bg-warning-100 dark:bg-warning-900/30',
                activity.type === 'issue' && 'bg-accent-100 dark:bg-accent-900/30',
                activity.type === 'commit' && 'bg-primary-100 dark:bg-primary-900/30',
                activity.type === 'comment' && 'bg-neutral-100 dark:bg-neutral-800'
              )}>
                {activity.type === 'pr' && <GitPullRequest className="w-5 h-5 text-success-600 dark:text-success-400" />}
                {activity.type === 'star' && <Star className="w-5 h-5 text-warning-600 dark:text-warning-400" />}
                {activity.type === 'issue' && <MessageSquare className="w-5 h-5 text-accent-600 dark:text-accent-400" />}
                {activity.type === 'commit' && <FileCode className="w-5 h-5 text-primary-600 dark:text-primary-400" />}
                {activity.type === 'comment' && <MessageSquare className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />}
              </div>
              <div className="flex-1">
                <p className="text-sm text-neutral-900 dark:text-white">{activity.title}</p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">{activity.time}</p>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

function BookmarksTab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {mockBookmarkCollections.map((collection, i) => (
        <motion.div key={collection.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
          <Card variant="hoverable" padding="lg" className="cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-primary-500" />
                <h3 className="font-semibold text-neutral-900 dark:text-white">{collection.name}</h3>
              </div>
              <Badge variant="default">{collection.repositories.length}</Badge>
            </div>
            <div className="space-y-2">
              {collection.repositories.slice(0, 3).map((repo) => (
                <Link key={repo.id} to={`/repository/${repo.id}`} className="block text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 truncate">
                  {repo.owner}/{repo.name}
                </Link>
              ))}
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

function RepositoriesTab() {
  return (
    <div className="space-y-4">
      {mockRepositories.slice(0, 4).map((repo, i) => (
        <motion.div key={repo.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
          <Card variant="hoverable" padding="md" className="cursor-pointer">
            <Link to={`/repository/${repo.id}`} className="block">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-neutral-900 dark:text-white">{repo.owner}/{repo.name}</h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{repo.description}</p>
                </div>
                <div className="flex items-center gap-4 text-sm text-neutral-500 dark:text-neutral-400">
                  <span className="flex items-center gap-1"><Star className="w-4 h-4" />{repo.stars.toLocaleString()}</span>
                </div>
              </div>
            </Link>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

function DiscussionsTab() {
  const discussions = [
    { title: 'How to set up proper env variables?', replies: 23, time: '2h ago' },
    { title: 'Best practices for error handling', replies: 15, time: '1d ago' },
    { title: 'Architecture decisions for v2.0', replies: 42, time: '3d ago' },
  ];

  return (
    <div className="space-y-4">
      {discussions.map((discussion, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
          <Card variant="hoverable" padding="md" className="cursor-pointer">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-neutral-900 dark:text-white">{discussion.title}</h3>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{discussion.replies} replies • {discussion.time}</p>
              </div>
              <MessageSquare className="w-5 h-5 text-neutral-400" />
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}