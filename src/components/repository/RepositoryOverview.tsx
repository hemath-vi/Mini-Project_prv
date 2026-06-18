import { Card, Avatar } from '../ui';
import type { Repository } from '../../types';

interface RepositoryOverviewProps {
  repository: Repository;
}

export function RepositoryOverview({ repository }: RepositoryOverviewProps) {
  const contributors = [
    { name: 'Sarah Chen', contributions: 234, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
    { name: 'Mike Johnson', contributions: 189, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Alex Rivera', contributions: 156, avatar: 'https://images.unsplash.com/photo-1472098547158-a53f365da70e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Emily Park', contributions: 98, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'David Kim', contributions: 67, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
  ];

  const recentActivity = [
    { type: 'pr', title: 'Merge pull request #234', author: 'Sarah Chen', time: '2 hours ago' },
    { type: 'issue', title: 'Bug: Memory leak in async handler', author: 'Alex Rivera', time: '5 hours ago' },
    { type: 'commit', title: 'fix: resolve race condition', author: 'Mike Johnson', time: '1 day ago' },
    { type: 'pr', title: 'Add new feature flags', author: 'Emily Park', time: '2 days ago' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Content */}
      <div className="lg:col-span-2 space-y-6">
        {/* About */}
        <Card variant="default" padding="lg">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
            About
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400">
            {repository.description} This repository provides a comprehensive toolkit for developers
            building modern applications. With active community contributions and regular updates,
            it has become one of the most popular projects in its category.
          </p>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-xl">
              <div className="text-2xl font-bold text-neutral-900 dark:text-white">
                {repository.contributors.toLocaleString()}
              </div>
              <div className="text-sm text-neutral-500 dark:text-neutral-400">Contributors</div>
            </div>
            <div className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-xl">
              <div className="text-2xl font-bold text-neutral-900 dark:text-white">
                {repository.stars.toLocaleString()}
              </div>
              <div className="text-sm text-neutral-500 dark:text-neutral-400">Stars</div>
            </div>
            <div className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-xl">
              <div className="text-2xl font-bold text-neutral-900 dark:text-white">
                {repository.forks.toLocaleString()}
              </div>
              <div className="text-sm text-neutral-500 dark:text-neutral-400">Forks</div>
            </div>
            <div className="p-4 bg-neutral-50 dark:bg-neutral-800 rounded-xl">
              <div className="text-2xl font-bold text-neutral-900 dark:text-white">
                {repository.rating}/5
              </div>
              <div className="text-sm text-neutral-500 dark:text-neutral-400">Rating</div>
            </div>
          </div>
        </Card>

        {/* Activity Graph */}
        <Card variant="default" padding="lg">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
            Activity
          </h2>
          <div className="flex items-end gap-1 h-32">
            {repository.activity.map((value, i) => (
              <div
                key={i}
                className="flex-1 bg-primary-200 dark:bg-primary-800/50 rounded-t hover:bg-primary-400 dark:hover:bg-primary-600 transition-colors cursor-pointer"
                style={{ height: `${(value / Math.max(...repository.activity)) * 100}%` }}
                title={`${value} commits`}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-neutral-500 dark:text-neutral-400 mt-2">
            <span>12 months ago</span>
            <span>Now</span>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card variant="default" padding="lg">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  activity.type === 'pr' ? 'bg-success-100 dark:bg-success-900/30 text-success-600 dark:text-success-400' :
                  activity.type === 'issue' ? 'bg-warning-100 dark:bg-warning-900/30 text-warning-600 dark:text-warning-400' :
                  'bg-accent-100 dark:bg-accent-900/30 text-accent-600 dark:text-accent-400'
                }`}>
                  {activity.type === 'pr' ? '⬆' : activity.type === 'issue' ? '!' : '•'}
                </div>
                <div>
                  <p className="text-sm text-neutral-900 dark:text-white">{activity.title}</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    by {activity.author} • {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Languages */}
        <Card variant="default" padding="lg">
          <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Languages</h3>
          <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden flex">
            <div className="bg-[#f7df1e] w-[60%]" title="JavaScript" />
            <div className="bg-[#3178c6] w-[30%]" title="TypeScript" />
            <div className="bg-[#e34c26] w-[10%]" title="HTML" />
          </div>
          <div className="mt-4 space-y-2">
            {[
              { name: 'JavaScript', percentage: 60, color: '#f7df1e' },
              { name: 'TypeScript', percentage: 30, color: '#3178c6' },
              { name: 'HTML', percentage: 10, color: '#e34c26' },
            ].map((lang) => (
              <div key={lang.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: lang.color }} />
                  <span className="text-neutral-700 dark:text-neutral-300">{lang.name}</span>
                </div>
                <span className="text-neutral-500 dark:text-neutral-400">{lang.percentage}%</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Contributors */}
        <Card variant="default" padding="lg">
          <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Top Contributors</h3>
          <div className="space-y-3">
            {contributors.map((contributor, i) => (
              <div key={contributor.name} className="flex items-center gap-3">
                <span className="text-sm font-medium text-neutral-400 w-4">{i + 1}</span>
                <Avatar src={contributor.avatar} alt={contributor.name} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-neutral-900 dark:text-white truncate">
                    {contributor.name}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {contributor.contributions} contributions
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card variant="default" padding="lg">
          <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Repository Health</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-neutral-600 dark:text-neutral-400">Documentation</span>
                <span className="text-neutral-900 dark:text-white font-medium">85%</span>
              </div>
              <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                <div className="h-full bg-success-500 rounded-full" style={{ width: '85%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-neutral-600 dark:text-neutral-400">Test Coverage</span>
                <span className="text-neutral-900 dark:text-white font-medium">72%</span>
              </div>
              <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                <div className="h-full bg-accent-500 rounded-full" style={{ width: '72%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-neutral-600 dark:text-neutral-400">Issue Response Time</span>
                <span className="text-neutral-900 dark:text-white font-medium">~2 days</span>
              </div>
              <div className="h-2 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                <div className="h-full bg-primary-500 rounded-full" style={{ width: '60%' }} />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
