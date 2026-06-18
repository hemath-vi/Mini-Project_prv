import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Star,
  GitFork,
  Eye,
  AlertCircle,
  GitPullRequest,
  MessageSquare,
  History,
  BarChart3,
  Code,
  Bot,
  ChevronLeft,
  ExternalLink,
  Settings,
  Folder,
  File,
  Clock
} from 'lucide-react';
import { clsx } from 'clsx';
import { Button, Card, Badge } from '../components/ui';
import { mockRepositories, mockPullRequests, mockCommits, mockChannels, mockMessages } from '../data/mockData';
import { RepositoryOverview } from '../components/repository/RepositoryOverview';
import { RepositoryAIChat } from '../components/repository/RepositoryAIChat';
import { RepositoryPullRequests } from '../components/repository/RepositoryPullRequests';
import { RepositoryDiscussions } from '../components/repository/RepositoryDiscussions';
import { RepositoryCommits } from '../components/repository/RepositoryCommits';
import { RepositoryAnalytics } from '../components/repository/RepositoryAnalytics';

const tabs = [
  { id: 'overview', label: 'Overview', icon: Eye },
  { id: 'code', label: 'Code', icon: Code },
  { id: 'ai-chat', label: 'AI Chat', icon: Bot },
  { id: 'pull-requests', label: 'Pull Requests', icon: GitPullRequest },
  { id: 'issues', label: 'Issues', icon: AlertCircle },
  { id: 'discussions', label: 'Discussions', icon: MessageSquare },
  { id: 'commits', label: 'Commits', icon: History },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export function RepositoryPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const repository = mockRepositories.find((r) => r.id === id) || mockRepositories[0];

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 pt-16">
      {/* Header */}
      <div className="bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 mb-4">
            <Link to="/home" className="hover:text-neutral-700 dark:hover:text-neutral-200">
              Repositories
            </Link>
            <ChevronLeft className="w-4 h-4 rotate-180" />
            <span className="text-neutral-900 dark:text-white">{repository.owner}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
                  {repository.owner}/{repository.name}
                </h1>
                <Badge variant="primary" size="sm">
                  Public
                </Badge>
              </div>
              <p className="text-neutral-600 dark:text-neutral-400 mt-2 max-w-2xl">
                {repository.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-3">
                {repository.tags.map((tag) => (
                  <Badge key={tag} variant="default" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button variant="secondary" leftIcon={<Star className="w-4 h-4" />}>
                Star
                <span className="ml-1 text-neutral-500 dark:text-neutral-400">
                  {repository.stars.toLocaleString()}
                </span>
              </Button>
              <Button variant="secondary" leftIcon={<GitFork className="w-4 h-4" />}>
                Fork
                <span className="ml-1 text-neutral-500 dark:text-neutral-400">
                  {repository.forks.toLocaleString()}
                </span>
              </Button>
              <Button
                variant="ghost"
                className="w-10 h-10 p-0"
                leftIcon={<Settings className="w-5 h-5" />}
              />
              <a
                href={`https://github.com/${repository.owner}/${repository.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 text-sm font-medium px-4 py-2 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-800">
            <StatItem icon={<Star className="w-4 h-4" />} label="Stars" value={repository.stars.toLocaleString()} />
            <StatItem icon={<GitFork className="w-4 h-4" />} label="Forks" value={repository.forks.toLocaleString()} />
            <StatItem icon={<GitPullRequest className="w-4 h-4" />} label="Pull Requests" value={repository.pullRequests} />
            <StatItem icon={<AlertCircle className="w-4 h-4" />} label="Issues" value={repository.openIssues} />
            <StatItem icon={<MessageSquare className="w-4 h-4" />} label="Discussions" value={mockChannels.reduce((sum, ch) => sum + ch.messageCount, 0).toLocaleString()} />
            <StatItem icon={<Eye className="w-4 h-4" />} label="Rating" value={`${repository.rating}/5`} />
          </div>
        </div>
      </div>

      {/* Tabs */}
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
                {tab.id === 'pull-requests' && repository.pullRequests > 0 && (
                  <Badge variant="primary" size="sm">
                    {mockPullRequests.filter((pr) => pr.status === 'open').length}
                  </Badge>
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && <RepositoryOverview repository={repository} />}
        {activeTab === 'code' && <RepositoryCode />}
        {activeTab === 'ai-chat' && <RepositoryAIChat repository={repository} />}
        {activeTab === 'pull-requests' && <RepositoryPullRequests pullRequests={mockPullRequests} />}
        {activeTab === 'issues' && <RepositoryIssues />}
        {activeTab === 'discussions' && <RepositoryDiscussions channels={mockChannels} messages={mockMessages} />}
        {activeTab === 'commits' && <RepositoryCommits commits={mockCommits} />}
        {activeTab === 'analytics' && <RepositoryAnalytics repository={repository} />}
      </div>
    </div>
  );
}

function StatItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-neutral-400 dark:text-neutral-500">{icon}</span>
      <span className="text-sm text-neutral-600 dark:text-neutral-400">{label}:</span>
      <span className="text-sm font-medium text-neutral-900 dark:text-white">{value}</span>
    </div>
  );
}

// Updated GitHub-style File Explorer
function RepositoryCode() {
  const fileTree = [
    { name: '.github/workflows', type: 'folder', message: 'Update CI pipeline', date: '2 days ago' },
    { name: 'src', type: 'folder', message: 'Add new dashboard components', date: '5 hours ago' },
    { name: 'public', type: 'folder', message: 'Update favicon', date: '1 month ago' },
    { name: '.gitignore', type: 'file', message: 'Ignore build artifacts', date: '2 months ago' },
    { name: 'package.json', type: 'file', message: 'Bump dependencies to latest', date: '5 hours ago' },
    { name: 'README.md', type: 'file', message: 'Update installation instructions', date: '1 week ago' },
    { name: 'tsconfig.json', type: 'file', message: 'Enable strict mode', date: '3 months ago' },
  ];

  return (
    <div className="max-w-5xl">
      <div className="border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden bg-white dark:bg-neutral-900">
        {/* Latest Commit Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-neutral-50 dark:bg-neutral-800/50 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 gap-2">
          <div className="flex items-center gap-3 text-sm">
            <img src="https://images.unsplash.com/photo-1472098547158-a53f365da70e?w=32&h=32&fit=crop&crop=face" alt="User" className="w-6 h-6 rounded-full" />
            <span className="font-semibold text-neutral-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 cursor-pointer">
              developer-vi
            </span>
            <span className="text-neutral-600 dark:text-neutral-400 truncate max-w-xs sm:max-w-md hover:text-primary-600 cursor-pointer">
              Add new dashboard components
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-neutral-500 flex-shrink-0">
            <Clock className="w-4 h-4" />
            <span className="hidden sm:inline">5 hours ago</span>
            <span className="font-mono text-xs ml-2 bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded">f8a93c1</span>
          </div>
        </div>

        {/* File List */}
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {fileTree.map((item, index) => (
            <div 
              key={index} 
              className="flex items-center justify-between px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3 w-1/2 sm:w-1/3">
                {item.type === 'folder' ? (
                  <Folder className="w-5 h-5 text-blue-500 dark:text-blue-400 fill-blue-500/20" />
                ) : (
                  <File className="w-5 h-5 text-neutral-400 dark:text-neutral-500" />
                )}
                <span className="text-sm font-medium text-neutral-900 dark:text-neutral-200 hover:text-primary-600 dark:hover:text-primary-400">
                  {item.name}
                </span>
              </div>
              
              <div className="w-1/3 text-sm text-neutral-500 truncate hidden sm:block">
                <span className="hover:text-primary-600 dark:hover:text-primary-400">
                  {item.message}
                </span>
              </div>
              
              <div className="w-auto sm:w-1/4 text-sm text-neutral-500 text-right whitespace-nowrap">
                {item.date}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Render README if it exists */}
      <div className="mt-6 border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden bg-white dark:bg-neutral-900">
        <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/50 flex items-center gap-2">
           <File className="w-4 h-4 text-neutral-500" />
           <span className="text-sm font-semibold text-neutral-900 dark:text-white">README.md</span>
        </div>
        <div className="p-8 prose dark:prose-invert max-w-none">
          <h1>Welcome to the Repository</h1>
          <p>This is a simulated view of a GitHub repository inside OpenSource Nexus. The code explorer above gives users an instant, familiar interface to browse the codebase.</p>
          <h3>Getting Started</h3>
          <pre><code>npm install
npm run dev</code></pre>
        </div>
      </div>
    </div>
  );
}

function RepositoryIssues() {
  const issues = [
    { id: 1, title: 'Bug: Memory leak in event listener', author: 'user1', status: 'open', labels: ['bug', 'high priority'], comments: 12 },
    { id: 2, title: 'Feature: Add dark mode support', author: 'user2', status: 'open', labels: ['enhancement'], comments: 8 },
    { id: 3, title: 'Docs: Update API reference', author: 'user3', status: 'closed', labels: ['documentation'], comments: 3 },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
          Issues
        </h2>
        <Button variant="primary" size="sm">New Issue</Button>
      </div>

      <div className="space-y-3">
        {issues.map((issue) => (
          <Card key={issue.id} variant="default" padding="md" className="hover:border-primary-200 dark:hover:border-primary-800 transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className={clsx(
                'w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                issue.status === 'open' ? 'bg-success-100 dark:bg-success-900/30' : 'bg-neutral-200 dark:bg-neutral-700'
              )}>
                <AlertCircle className={clsx(
                  'w-3 h-3',
                  issue.status === 'open' ? 'text-success-600 dark:text-success-400' : 'text-neutral-500'
                )} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-neutral-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400">
                  {issue.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  {issue.labels.map((label) => (
                    <Badge key={label} variant="default" size="sm">{label}</Badge>
                  ))}
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">
                  #{issue.id} opened by {issue.author} • {issue.comments} comments
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}