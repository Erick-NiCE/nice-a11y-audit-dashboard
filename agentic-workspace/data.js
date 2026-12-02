/* One sample-data module. Both renderings (Agentic and Lynn) read this and
   nothing else, so any visible difference is the design system, not the data.
   All content is invented sample data for a fictional contact center. */

export const PERSONAS = [
  { id: 'all', label: 'All use cases' },
  { id: 'qa', label: 'Quality' },
  { id: 'wfm', label: 'Workforce' },
];

/* icon keys are mapped to each system's own icons in app.js */
export const NAV = {
  all: [{ id: 'main', items: [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'opps', label: 'Agent Opportunities', icon: 'bulb' },
    { id: 'analyze', label: 'Analyze', icon: 'chart', children: [{ id: 'overview', label: 'Overview' }, { id: 'goals', label: 'Goals' }] },
    { id: 'ask', label: 'Conversations', icon: 'chat' },
  ] }],
  qa: [{ id: 'main', items: [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'opps', label: 'Agent Opportunities', icon: 'bulb' },
    { id: 'analyze', label: 'Evaluations', icon: 'chart' },
    { id: 'ask', label: 'Conversations', icon: 'chat' },
  ] }],
  wfm: [{ id: 'main', items: [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'opps', label: 'Agent Opportunities', icon: 'bulb' },
    { id: 'analyze', label: 'Schedules', icon: 'chart' },
    { id: 'ask', label: 'Conversations', icon: 'chat' },
  ] }],
};
export const SAVED = [{ id: 's1', label: 'Weekly service review', icon: 'file' }];
export const SHARED = [{ id: 'sh1', label: 'Billing queue health', icon: 'chart' }];

export const SCREENS = [
  { id: 'home', label: 'Home', crumb: ['Home'] },
  { id: 'ask', label: 'Ask conversation', crumb: ['Home', 'Conversations', 'Repeat caller patterns'] },
  { id: 'opps', label: 'Agent Opportunities', crumb: ['Home', 'Agent Opportunities'] },
  { id: 'analyze', label: 'Analyze', crumb: ['Home', 'Analyze', 'Overview'] },
];

export const SCOPES = [{ id: 'all', label: 'All interactions' }, { id: 'voice', label: 'Voice only' }, { id: 'digital', label: 'Digital only' }];

/* ---- Home ---- */
export const HOME = {
  briefing: {
    narrative: 'Handle time is down 6% this week, driven by fewer password-reset calls. Two queues are still above their abandon target, and weekend coverage is the main risk.',
    stats: [
      { label: 'queues at risk', value: '2', tone: 'critical' },
      { label: 'agent hours freed', value: '38', tone: 'success' },
      { label: 'interactions', value: '14.2k' },
    ],
    actions: [{ title: 'Automate password-reset calls', body: 'They follow the same script in 91% of cases.', value: 'Save about 4 hrs/week', actionLabel: 'Review' }],
    sourcesNote: 'Based on Interactions and Queue metrics, last 7 days',
  },
  kpis: [
    { id: 'aht', label: 'Average handle time', value: '6:18', delta: '-6.1%', dir: 'down', tone: 'good', status: 'success', scope: 'All voice queues', period: 'Last 7 days', series: [7.1, 7.0, 6.8, 6.9, 6.6, 6.4, 6.3] },
    { id: 'abandon', label: 'Abandon rate', value: '5.8%', delta: '+0.9 pts', dir: 'up', tone: 'bad', status: 'critical', scope: 'Billing, Returns', period: 'Last 7 days', series: [4.2, 4.5, 4.4, 5.0, 5.3, 5.6, 5.8] },
    { id: 'csat', label: 'Customer satisfaction', value: '4.3', delta: '+0.1', dir: 'up', tone: 'good', scope: 'All channels', period: 'Last 7 days', series: [4.1, 4.2, 4.2, 4.2, 4.3, 4.3, 4.3] },
  ],
  feed: [
    { id: 'f1', cat: 'signal', text: 'Abandon rate on the Billing queue is up 0.9 points since Monday.', action: 'Investigate' },
    { id: 'f2', cat: 'automate', text: 'Password-reset calls can be handled by a self-service flow.', action: 'Review' },
    { id: 'f3', cat: 'signal', text: 'Returns wait time passed its 90 second target on Saturday.', action: 'Investigate' },
    { id: 'f4', cat: 'improve', text: 'Greeting compliance is 6 points under target for agents in their first month.', action: 'Coach' },
    { id: 'f5', cat: 'knowledge', text: 'No article covers the new extended refund window.', action: 'Draft' },
  ],
  feedCats: [['all', 'All'], ['signal', 'Signal'], ['automate', 'Automate'], ['improve', 'Improve'], ['knowledge', 'Knowledge']],
  suggestions: ['Why did handle time drop this week?', 'Which queues are above their abandon target?', 'What are customers calling about most?'],
};

/* ---- Ask conversation ---- */
export const ASK = {
  question: 'Which customers are calling back about the same issue, and why?',
  reasoning: 'Grouped the last 7 days of voice interactions by customer and topic, kept customers with two or more calls on one topic, then compared their first and second calls for the missing resolution step.',
  /* [[n:noun]] marks where a citation chip sits; it is split out at render time */
  answer: 'About **9% of voice customers** called back within seven days about the same issue. Three topics make up most of it:\n\n- *Refund status* (41% of repeat calls): the confirmation email does not say how long a refund takes.\n- *Plan changes* (27%): agents correct the plan, but the change is not visible in the app until the next day.\n- *Delivery windows* (18%): customers are told a window, then called with a different one.\n\nFixing the refund confirmation message would remove the largest share. [[1284:interactions]]',
  sources: [{ id: 'i', label: 'Interactions' }, { id: 't', label: 'Topic model' }, { id: 'r', label: 'Refund tickets' }],
  timeRange: 'Last 7 days',
  followUps: ['Draft a clearer refund confirmation message', 'Show repeat callers by queue', 'Which agents resolve plan changes first time?'],
  scope: 'all',
};

/* ---- Agent Opportunities ---- */
export const OPPS = {
  filters: [
    { id: 'date', label: 'Date', options: ['Last 7 days', 'Last 30 days', 'Last 90 days'], index: 0 },
    { id: 'channel', label: 'Channel', options: ['All channels', 'Voice', 'Chat', 'Email'], index: 0 },
    { id: 'project', label: 'Project', options: ['All projects', 'Billing', 'Returns', 'Onboarding'], index: 0 },
  ],
  briefing: {
    narrative: 'Seven automation candidates are ready to review. Together they cover about 22% of voice volume and could free roughly 31 agent hours a week.',
    stats: [{ label: 'ready to review', value: '7', tone: 'success' }, { label: 'hours a week', value: '31', tone: 'success' }, { label: 'in progress', value: '3' }],
    sourcesNote: 'Based on Interactions, last 7 days',
  },
  views: [['briefing', 'Briefing'], ['full', 'Full']],
  groupBy: [['topics', 'Topics'], ['categories', 'Categories']],
  cards: {
    topics: [
      { title: 'Password reset', body: 'Customers read the same steps to an agent in 91% of calls.', value: 'Save about 4 hrs/week', actionLabel: 'Review' },
      { title: 'Order status lookup', body: 'The answer is already in the order system and never changes the outcome.', value: 'Save about 7 hrs/week', actionLabel: 'Review' },
      { title: 'Address change', body: 'Four fields, always confirmed back to the customer.', value: 'Save about 3 hrs/week', actionLabel: 'Review' },
      { title: 'Refund status', body: 'Repeat callers ask the same question twice in 41% of cases.', value: 'Prevent about 120 calls/week', actionLabel: 'Review' },
    ],
    categories: [
      { title: 'Account access', body: 'Password reset, unlock and username recovery share one flow.', value: 'Save about 6 hrs/week', actionLabel: 'Review' },
      { title: 'Order and delivery', body: 'Status, window and address questions can use one lookup.', value: 'Save about 11 hrs/week', actionLabel: 'Review' },
      { title: 'Billing questions', body: 'Refund status and invoice copies are routine and well documented.', value: 'Save about 9 hrs/week', actionLabel: 'Review' },
    ],
  },
};

/* ---- Analyze ---- */
export const ANALYZE = {
  tabs: [{ id: 'overview', label: 'Overview' }, { id: 'goals', label: 'Goals' }, { id: 'score', label: 'Scorecard', count: 4 }],
  filters: [
    { id: 'date', label: 'Date', options: ['Last 7 days', 'Last 30 days'], index: 0 },
    { id: 'channel', label: 'Channel', options: ['Voice', 'Chat', 'Email'], index: 0 },
    { id: 'queue', label: 'Queue', options: ['All queues', 'Billing', 'Returns', 'Support'], index: 0 },
    { id: 'team', label: 'Team', options: ['All teams', 'Team North', 'Team South'], index: 0 },
  ],
  briefing: {
    narrative: 'Voice handle time improved on five of the last seven days. The gain comes from Billing, while Returns is flat.',
    stats: [{ label: 'days improved', value: '5 of 7', tone: 'success' }, { label: 'avg handle time', value: '6:18' }, { label: 'queues flat', value: '1', tone: 'neutral' }],
    sourcesNote: 'Based on Queue metrics, last 7 days',
  },
  chart: {
    title: 'Average handle time by day',
    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    series: [
      { name: 'Billing', data: [7.4, 7.2, 6.9, 6.7, 6.4, 6.2, 6.1] },
      { name: 'Returns', data: [6.3, 6.4, 6.2, 6.3, 6.2, 6.3, 6.2] },
    ],
    unit: 'min',
  },
};
