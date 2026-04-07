export const PROJECTS = [
  {
    id: 1,
    name: 'Quantum Core Upgrade',
    description: 'Migrating legacy infrastructure to the new distributed ledger system for enhanced security and scalability.',
    department: 'ENGINEERING',
    status: 'ACTIVE',
    owner: {
      name: 'Marcus Chen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    },
    progress: 72,
    taskCount: 24,
    overdueCount: 0,
    lastUpdated: 'Updated 2 hours ago',
    objective: 'Migrate 100% of core services by Q3',
    completion_rate: 68,
    blocked_tasks: 2,
    spillover_tasks: 0,
    goals: [
      { id: 1, text: 'Finalize Tonal Palette', completed: true },
      { id: 2, text: 'Audit Legacy UI Borders', completed: true },
      { id: 3, text: 'Define North Star Strategy', completed: false }
    ],
    meetings: [
      { id: 1, title: 'Sync: Palette Review', time: 'Tomorrow, 10:00 AM', participants: 4 },
      { id: 2, title: 'Workshop: Type Scale', time: 'Friday, 2:30 PM', participants: 6 }
    ]
  },
  {
    id: 2,
    name: 'Global Launch 2024',
    description: 'Coordinating multi-channel marketing campaigns across EMEA and APAC regions for our flagship product.',
    department: 'MARKETING',
    status: 'AT_RISK',
    owner: {
      name: 'Sarah Jenkins',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    },
    progress: 45,
    taskCount: 18,
    overdueCount: 5,
    lastUpdated: 'Updated 4 hours ago',
    objective: 'Achieve 1M+ reach across all channels',
    completion_rate: 42,
    blocked_tasks: 4,
    spillover_tasks: 3,
    goals: [
      { id: 1, text: 'Press Kit V1', completed: true },
      { id: 2, text: 'Influencer Outreach', completed: false },
      { id: 3, text: 'Ad Spend Allocation', completed: false }
    ],
    meetings: [
      { id: 3, title: 'PR Sync', time: 'Today, 4:00 PM', participants: 8 }
    ]
  },
  {
    id: 3,
    name: 'Mobile App Refresh',
    description: 'Complete UI overhaul of the iOS and Android applications following the new design language guidelines.',
    department: 'PRODUCT',
    status: 'COMPLETED',
    owner: {
      name: 'David Wilson',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    },
    progress: 100,
    taskCount: 42,
    overdueCount: 0,
    lastUpdated: 'Updated 1 day ago',
    objective: 'Release to App Store by July 15',
    completion_rate: 100,
    blocked_tasks: 0,
    spillover_tasks: 0,
    goals: [
      { id: 1, text: 'Figma Review', completed: true },
      { id: 2, text: 'Style Guide Final', completed: true }
    ],
    meetings: []
  },
  {
    id: 4,
    name: 'Data Privacy Shield',
    description: 'Implementing advanced encryption layers and GDPR compliance tracking across all customer-facing platforms.',
    department: 'ENGINEERING',
    status: 'ACTIVE',
    owner: {
      name: 'Elena Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    progress: 30,
    taskCount: 12,
    overdueCount: 0,
    lastUpdated: 'Updated 5 hours ago',
    objective: '100% compliance by year end',
    completion_rate: 30,
    blocked_tasks: 1,
    spillover_tasks: 0,
    goals: [],
    meetings: []
  },
  {
    id: 5,
    name: 'Office Relocation',
    description: 'Managing the logistics and setup for the new HQ building in downtown, including network infra and seating.',
    department: 'OPERATIONS',
    status: 'AT_RISK',
    owner: {
      name: 'Thomas Wright',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    progress: 15,
    taskCount: 56,
    overdueCount: 12,
    lastUpdated: 'Updated 8 hours ago',
    objective: 'Move team by August 1st',
    completion_rate: 15,
    blocked_tasks: 8,
    spillover_tasks: 10,
    goals: [],
    meetings: []
  }
];

export const TASKS = {
  1: [
    { id: 101, title: 'Finalize Tonal Palette', priority: 'HIGH', dueDate: 'Oct 12', status: 'COMPLETED' },
    { id: 102, title: 'Audit Legacy UI Borders', priority: 'MEDIUM', dueDate: 'Oct 15', status: 'ONGOING' },
    { id: 103, title: 'Define North Star Strategy', priority: 'MEDIUM', dueDate: 'Oct 20', status: 'ONGOING' },
    { id: 104, title: 'API Documentation', priority: 'LOW', dueDate: 'Oct 25', status: 'ONGOING' }
  ],
  2: [
    { id: 201, title: 'Finalize PR Strategy', priority: 'HIGH', dueDate: 'Oct 5', status: 'OVERDUE' },
    { id: 202, title: 'Influencer Briefing', priority: 'MEDIUM', dueDate: 'Oct 10', status: 'ONGOING' }
  ]
};

export const DEPARTMENTS = ['ENGINEERING', 'MARKETING', 'PRODUCT', 'OPERATIONS', 'SALES', 'HR'];
export const STATUSES = ['ACTIVE', 'AT_RISK', 'COMPLETED'];
export const USERS = [
  { name: 'Marcus Chen', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
  { name: 'Sarah Jenkins', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
  { name: 'David Wilson', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  { name: 'Elena Rodriguez', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
  { name: 'Thomas Wright', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' }
];
