export type FormRow = {
  id: string;
  name: string;
  project: string;
  platform: 'Web' | 'Mobile';
  starts: number;
  submissions: number;
  restores: number;
  errors: number;
  health: 'Healthy' | 'Needs attention' | 'Not installed';
};

// UI SAMPLE DATA ONLY — replace with org-scoped Supabase queries.
export const forms: FormRow[] = [
  { id: 'contact', name: 'Contact enquiry', project: 'Acme Website', platform: 'Web', starts: 2480, submissions: 1837, restores: 142, errors: 3, health: 'Healthy' },
  { id: 'quote', name: 'Request a quote', project: 'Northstar Agency', platform: 'Web', starts: 1845, submissions: 1167, restores: 226, errors: 21, health: 'Needs attention' },
  { id: 'signup', name: 'Account registration', project: 'Orbit Mobile', platform: 'Mobile', starts: 1234, submissions: 970, restores: 79, errors: 2, health: 'Healthy' },
  { id: 'application', name: 'Application form', project: 'Acme Website', platform: 'Web', starts: 940, submissions: 665, restores: 103, errors: 8, health: 'Needs attention' },
  { id: 'booking', name: 'Booking enquiry', project: 'Studio Website', platform: 'Web', starts: 518, submissions: 430, restores: 18, errors: 0, health: 'Healthy' },
];

export const initialProjects = [
  { id: 'p1', name: 'Acme Website', domain: 'acme.example', platform: 'Web', forms: 2, status: 'Active' },
  { id: 'p2', name: 'Northstar Agency', domain: 'northstar.example', platform: 'Web', forms: 1, status: 'Active' },
  { id: 'p3', name: 'Orbit Mobile', domain: 'iOS & Android', platform: 'Mobile', forms: 1, status: 'Active' },
  { id: 'p4', name: 'Studio Website', domain: 'studio.example', platform: 'Web', forms: 1, status: 'Active' },
];

export const weeklyTrend = [
  { day: 'Mon', starts: 66, submissions: 48 },
  { day: 'Tue', starts: 84, submissions: 61 },
  { day: 'Wed', starts: 73, submissions: 56 },
  { day: 'Thu', starts: 94, submissions: 69 },
  { day: 'Fri', starts: 80, submissions: 63 },
  { day: 'Sat', starts: 51, submissions: 43 },
  { day: 'Sun', starts: 58, submissions: 45 },
];

export const initialAlerts = [
  { id: 1, title: 'Submission errors above normal', project: 'Northstar Agency', form: 'Request a quote', time: '12 min ago', severity: 'Critical' },
  { id: 2, title: 'Repeated failed submissions', project: 'Acme Website', form: 'Application form', time: '2 hours ago', severity: 'Warning' },
  { id: 3, title: 'Form activity has stopped', project: 'Orbit Mobile', form: 'Account registration', time: 'Yesterday', severity: 'Information' },
];
