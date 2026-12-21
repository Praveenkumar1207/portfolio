export const projects = [
  {
    name: 'Multi-Tenant LMS',
    period: 'February 2026 – May 2026',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    description:
      'A multi-tenant e-learning platform with tenantId-scoped data isolation and 4-role RBAC enforced across React Router guards and Express middleware. Includes dual-token JWT auth with refresh rotation, Google OAuth, and Brevo OTP-based password recovery. Automated certificate issuance with server-side PDF generation, UUIDv4 verification codes, and a public verification portal.',
    live: 'https://lms-frontend-tv3g.onrender.com/',
    github: 'https://github.com/Praveenkumar1207/lms-project',
  },
  {
    name: 'Splitify',
    subtitle: 'Expense Splitting App',
    period: null,
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Sequelize'],
    description:
      'An expense-splitting app with balance ledger logic. Settles group balances using a two-pointer greedy algorithm.',
    live: 'https://splitify-frontend-mdtn.onrender.com/',
    // Add your Splitify GitHub repo link below when ready
    github: null,
  },
  {
    name: 'Matrix AI',
    period: 'February 2025 – June 2025',
    stack: ['React.js', 'Express.js', 'PostgreSQL', 'Material UI'],
    description:
      'A web app that compares responses from multiple AI models side by side, handling 1,000+ concurrent queries with real-time response display. Tested by 100+ beta users.',
    // Add your Matrix AI demo or GitHub repo link below when ready
    live: null,
    github: null,
  },
]
