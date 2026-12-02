export const profileName = 'Ambrosius David Haryono'
export const backendStack = 'Java · Spring Boot'

export const skillGroups = [
  {
    id: 'backend',
    skills: [
      'Java',
      'Maven',
      'Spring Boot',
      'Spring Data JPA',
      'Project Reactor',
      'REST APIs',
      'Kafka',
      'JWT / JWKS',
    ],
  },
  { id: 'data', skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Flyway'] },
  { id: 'frontend', skills: ['TypeScript', 'JavaScript', 'Vue', 'React'] },
  {
    id: 'delivery',
    skills: [
      'Docker',
      'Kubernetes',
      'OpenShift',
      'Jenkins',
      'Argo CD',
      'JUnit',
      'Playwright',
      'Datadog',
      'Kibana',
    ],
  },
] as const

export const experience = [
  {
    employer: 'OCBC Indonesia',
    roles: [
      {
        id: 'banking',
        startMonth: '2026-05',
        endMonth: null,
        highlights: [
          'onboarding',
          'premiumOnboarding',
          'reactivePerformance',
          'workerRecovery',
        ],
        stack: ['Java', 'Spring Boot', 'Project Reactor', 'PostgreSQL'],
      },
    ],
  },
  {
    employer: 'Blibli',
    roles: [
      {
        id: 'authentication',
        startMonth: '2025-03',
        endMonth: '2026-05',
        highlights: ['signingKeys', 'messageIsolation', 'productionIncident'],
        stack: ['Java', 'Spring Boot', 'JWT / JWKS', 'Kafka', 'Kubernetes'],
      },
      {
        id: 'warehouse',
        startMonth: '2019-03',
        endMonth: '2025-03',
        highlights: ['modernization', 'migration', 'teamLeadership'],
        stack: ['Java', 'Spring Boot', 'Vue', 'JSP'],
      },
    ],
  },
] as const
