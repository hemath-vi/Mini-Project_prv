import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, GitFork, Eye, GitPullRequest, AlertCircle, MessageSquare, History, BarChart3, Bot, ChevronLeft, ExternalLink } from 'lucide-react';
import { clsx } from 'clsx';
import { Button, Badge } from '../components/ui';
import { mockRepositories } from '../data/mockData';
import { RepositoryOverview } from '../components/repository/RepositoryOverview';

const tabs = [
  { id: 'overview', label: 'Overview', icon: Eye },
  { id: 'ai-chat', label: 'AI Chat', icon: Bot },
  { id: 'discussions', label: 'Discussions', icon: MessageSquare },
  { id: 'commits', label: 'Commits', icon: History },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

export function RepositoryPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const repository = mockRepositories.find((r) => r.id === id) || mockRepositories[0];

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 pt-16">
      <div className="border-b border-neutral-200 dark:border-neutral-800 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-neutral-400 mb-2">
            <Link to="/home" className="hover:text-neutral-700 dark:hover:text-neutral-200"><ChevronLeft className="w-4 h-4 inline" /> Back</Link>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-bold text-neutral-900 dark:text-white">{repository.owner} / {repository.name}</h1>
              <Badge variant="default" size="sm">Public</Badge>
            </div>

            {/* Pushed Pull Requests & Issues to the top alongside Star/Fork */}
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="secondary" size="sm" leftIcon={<Star className="w-4 h-4" />}>
                Star <span className="ml-1 bg-neutral-200 dark:bg-neutral-800 px-1.5 rounded">{repository.stars}</span>
              </Button>
              <Button variant="secondary" size="sm" leftIcon={<GitFork className="w-4 h-4" />}>
                Fork <span className="ml-1 bg-neutral-200 dark:bg-neutral-800 px-1.5 rounded">{repository.forks}</span>
              </Button>
              <Button variant="secondary" size="sm" leftIcon={<GitPullRequest className="w-4 h-4" />}>
                Pull Requests <span className="ml-1 bg-neutral-200 dark:bg-neutral-800 px-1.5 rounded">{repository.pullRequests}</span>
              </Button>
              <Button variant="secondary" size="sm" leftIcon={<AlertCircle className="w-4 h-4" />}>
                Issues <span className="ml-1 bg-neutral-200 dark:bg-neutral-800 px-1.5 rounded">{repository.openIssues}</span>
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2">
          <nav className="flex gap-4 overflow-x-auto no-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={clsx(
                  'flex items-center gap-2 py-2 text-sm font-medium transition-colors border-b-2 whitespace-nowrap',
                  activeTab === tab.id
                    ? 'border-primary-500 text-neutral-900 dark:text-white'
                    : 'border-transparent text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'overview' && <RepositoryOverview repository={repository} />}
        {/* Render other components based on activeTab */}
      </div>
    </div>
  );
}