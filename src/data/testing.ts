import type { TestingCategory, TestingPlatform } from '@/types/portfolio'

export const testingCategories: TestingCategory[] = [
  { id: 'unit' },
  { id: 'store' },
  { id: 'component' },
  { id: 'integration' },
  { id: 'smoke' },
  { id: 'e2e' },
]

export const testingPlatforms: TestingPlatform[] = [
  {
    id: 'mobile',
    tools: [
      { id: 'jest', name: 'Jest' },
      {
        id: 'testing-library-react-native',
        name: 'React Native Testing Library',
      },
      {
        id: 'zustand-store-testing',
        name: 'Zustand Store Testing',
      },
      { id: 'maestro', name: 'Maestro' },
    ],
  },
  {
    id: 'web',
    tools: [
      { id: 'vitest', name: 'Vitest', projectDependent: true },
      { id: 'jest', name: 'Jest', projectDependent: true },
      {
        id: 'testing-library-react',
        name: 'React Testing Library',
      },
      { id: 'playwright', name: 'Playwright', projectDependent: true },
    ],
  },
]
