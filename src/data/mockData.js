export const PROJECTS = [
  {
    id: 1,
    name: 'Quantum Core Upgrade',
    description: 'Migrating legacy infrastructure to the new distributed ledger system for enhanced security and scalability.',
    department: 'ENGINEERING',
    status: 'ACTIVE',
    owner: { name: 'Marcus Chen' },
    progress: 72,
    taskCount: 24,
    overdueCount: 0,
    startDate: '2024-03-01',
    endDate: '2024-05-15',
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
    ],
    members: [
      { id: 1, name: 'Marcus Chen', role: 'Manager', department: 'ENGINEERING' },
      { id: 2, name: 'Elena Rodriguez', role: 'Contributor', department: 'ENGINEERING' },
      { id: 3, name: 'David Wilson', role: 'Contributor', department: 'PRODUCT' }
    ],
    documents: [
      { id: 1, name: 'System Architecture v2', type: 'PDF', uploadedBy: 'Marcus Chen', date: '2024-03-10' },
      { id: 2, name: 'Migration Checklist', type: 'Sheet', uploadedBy: 'Elena Rodriguez', date: '2024-03-12' }
    ]
  },
  {
    id: 2,
    name: 'Global Launch 2024',
    description: 'Coordinating multi-channel marketing campaigns across EMEA and APAC regions for our flagship product.',
    department: 'MARKETING',
    status: 'AT_RISK',
    owner: { name: 'Sarah Jenkins' },
    progress: 45,
    taskCount: 18,
    overdueCount: 5,
    startDate: '2024-02-15',
    endDate: '2024-04-10',
    lastUpdated: 'Updated 4 hours ago',
    objective: 'Achieve 1M+ reach across all channels',
    completion_rate: 42,
    blocked_tasks: 4,
    spillover_tasks: 3,
    goals: [
      { id: 1, text: 'Press Kit V1', completed: true },
      { id: 2, text: 'Influencer Outreach', completed: false }
    ],
    meetings: [
      { id: 3, title: 'PR Sync', time: 'Today, 4:00 PM', participants: 8 }
    ],
    members: [
      { id: 4, name: 'Sarah Jenkins', role: 'Manager', department: 'MARKETING' },
      { id: 5, name: 'Thomas Wright', role: 'Contributor', department: 'OPERATIONS' }
    ],
    documents: [
      { id: 3, name: 'Marketing Strategy', type: 'Doc', uploadedBy: 'Sarah Jenkins', date: '2024-02-20' }
    ]
  },
  {
    id: 3,
    name: 'Mobile App Refresh',
    description: 'Complete UI overhaul of the iOS and Android applications following the new design language guidelines.',
    department: 'PRODUCT',
    status: 'COMPLETED',
    owner: { name: 'David Wilson' },
    progress: 100,
    taskCount: 42,
    overdueCount: 0,
    startDate: '2024-01-10',
    endDate: '2024-03-30',
    lastUpdated: 'Updated 1 day ago',
    objective: 'Release to App Store by July 15',
    completion_rate: 100,
    blocked_tasks: 0,
    spillover_tasks: 0,
    goals: [],
    meetings: [],
    members: [],
    documents: []
  }
];

export const TASKS = {
  1: [
    { id: 101, title: 'Finalize Tonal Palette', priority: 'HIGH', dueDate: 'Oct 12', status: 'COMPLETED' },
    { id: 102, title: 'Audit Legacy UI Borders', priority: 'MEDIUM', dueDate: 'Oct 15', status: 'ONGOING' },
    { id: 103, title: 'Define North Star Strategy', priority: 'MEDIUM', dueDate: 'Oct 20', status: 'ONGOING' }
  ]
};

export const DEPARTMENTS = ['ENGINEERING', 'MARKETING', 'PRODUCT', 'OPERATIONS', 'SALES'];
export const USERS = [
  { name: 'Marcus Chen', department: 'ENGINEERING' },
  { name: 'Sarah Jenkins', department: 'MARKETING' },
  { name: 'David Wilson', department: 'PRODUCT' },
  { name: 'Elena Rodriguez', department: 'ENGINEERING' },
  { name: 'Thomas Wright', department: 'OPERATIONS' }
];
