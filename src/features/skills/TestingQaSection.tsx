import { useEffect, useRef, useState, type JSX, type SVGProps } from 'react'
import {
  Boxes,
  CircuitBoard,
  Component,
  FlaskConical,
  MonitorSmartphone,
  Route,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { testingCategories, testingPlatforms } from '@/data/testing'
import type {
  TestingCategoryId,
  TestingPlatformId,
  TestingTool,
  TestingToolId,
} from '@/types/portfolio'
import { cn } from '@/lib/utils'

type IconProps = SVGProps<SVGSVGElement>

const CATEGORY_ICONS: Record<TestingCategoryId, typeof FlaskConical> = {
  unit: FlaskConical,
  store: Boxes,
  component: Component,
  integration: CircuitBoard,
  smoke: Sparkles,
  e2e: Route,
}

const PLATFORM_ICONS: Record<TestingPlatformId, typeof Smartphone> = {
  mobile: Smartphone,
  web: MonitorSmartphone,
}

const TESTING_TOOL_ICONS: Record<
  TestingToolId,
  (props: IconProps) => JSX.Element
> = {
  jest: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2a8.5 8.5 0 0 0-8.5 8.5c0 3.2 1.8 6 4.5 7.4V21a1 1 0 0 0 1.6.8L12 20.2l2.4 1.6A1 1 0 0 0 16 21v-3.1c2.7-1.4 4.5-4.2 4.5-7.4A8.5 8.5 0 0 0 12 2zm-3.2 8.2a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm3.2-1.5a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm3.2 1.5a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z" />
    </svg>
  ),
  vitest: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.2 2 4 14.2h5.1L7.2 22 20 9.8h-5.8L19.8 2z" />
    </svg>
  ),
  'testing-library-react-native': (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M10.8 3.2a1.2 1.2 0 0 1 2.4 0l.4 1.3a.6.6 0 0 0 .4.4l1.3.4a1.2 1.2 0 0 1 0 2.3l-1.3.4a.6.6 0 0 0-.4.4l-.4 1.3a1.2 1.2 0 0 1-2.4 0l-.4-1.3a.6.6 0 0 0-.4-.4l-1.3-.4a1.2 1.2 0 0 1 0-2.3l1.3-.4a.6.6 0 0 0 .4-.4zM7 9h10a1 1 0 0 1 1 1v.8c0 .3-.1.6-.3.8L14.5 15v3.7l1.4 1.4a1 1 0 1 1-1.4 1.4L12 19.6l-2.5 2.5a1 1 0 0 1-1.4-1.4L9.5 18.7V15L6.3 11.6a1.2 1.2 0 0 1-.3-.8V10a1 1 0 0 1 1-1zm2.4 2.2L12 14.4l2.6-3.2z" />
    </svg>
  ),
  'testing-library-react': (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M10.8 3.2a1.2 1.2 0 0 1 2.4 0l.4 1.3a.6.6 0 0 0 .4.4l1.3.4a1.2 1.2 0 0 1 0 2.3l-1.3.4a.6.6 0 0 0-.4.4l-.4 1.3a1.2 1.2 0 0 1-2.4 0l-.4-1.3a.6.6 0 0 0-.4-.4l-1.3-.4a1.2 1.2 0 0 1 0-2.3l1.3-.4a.6.6 0 0 0 .4-.4zM7 9h10a1 1 0 0 1 1 1v.8c0 .3-.1.6-.3.8L14.5 15v3.7l1.4 1.4a1 1 0 1 1-1.4 1.4L12 19.6l-2.5 2.5a1 1 0 0 1-1.4-1.4L9.5 18.7V15L6.3 11.6a1.2 1.2 0 0 1-.3-.8V10a1 1 0 0 1 1-1zm2.4 2.2L12 14.4l2.6-3.2z" />
    </svg>
  ),
  'zustand-store-testing': (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 3c-2.1 0-3.8 1-4.7 2.5-.6.9-.8 2-.7 3.1C5.2 9.3 4.2 10.8 4.2 12.5c0 2 1.2 3.7 3 4.6.4 1.6 1.6 2.9 3.1 3.5.5.2 1.1.4 1.7.4s1.2-.1 1.7-.4c1.5-.6 2.7-1.9 3.1-3.5 1.8-.9 3-2.6 3-4.6 0-1.7-1-3.2-2.4-3.9.1-1.1-.1-2.2-.7-3.1C15.8 4 14.1 3 12 3zm-2 7.2a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zm4 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zM9.6 15c.6.7 1.4 1.1 2.4 1.1h.01c1 0 1.8-.4 2.4-1.1.1.6 0 1.2-.3 1.7-.4.6-1.1 1-1.9 1.1h-.4c-.8-.1-1.5-.5-1.9-1.1-.3-.5-.4-1.1-.3-1.7z" />
    </svg>
  ),
  maestro: (props) => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect
        x="6.25"
        y="2.75"
        width="11.5"
        height="18.5"
        rx="2.25"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        d="M10 5.75h4M12 18.25h.01"
      />
      <path
        fill="currentColor"
        d="M9.4 10.1 12 8.4l2.6 1.7v2.5L12 14.3l-2.6-1.7z"
      />
    </svg>
  ),
  playwright: (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4 7.4A2.8 2.8 0 0 1 5.6 4.9L12 2.2l6.4 2.7A2.8 2.8 0 0 1 20 7.4v3.8c0 3.4-1.9 6.5-4.9 8L12 21.2l-3.1-1.5c-3-1.5-4.9-4.6-4.9-8zm4.2 1.2c0-.7.5-1.2 1.2-1.2h5.2c.7 0 1.2.5 1.2 1.2v3.8c0 .7-.5 1.2-1.2 1.2H9.4c-.7 0-1.2-.5-1.2-1.2zm2.2 1v1.8h3.2V9.6z" />
    </svg>
  ),
}

function TestingToolCard({
  tool,
  visible,
  index,
}: {
  tool: TestingTool
  visible: boolean
  index: number
}) {
  const { t } = useTranslation('skills')
  const Icon = TESTING_TOOL_ICONS[tool.id]

  return (
    <li
      className={cn(
        'flex h-full flex-col gap-3 rounded-xl border border-border/80 bg-background/50 p-4',
        'motion-safe:transition-[opacity,transform] motion-safe:duration-500 motion-safe:ease-out',
        visible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-2 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100',
      )}
      style={{
        transitionDelay: visible ? `${120 + index * 50}ms` : '0ms',
      }}
    >
      <div className="flex items-start gap-3">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-card text-primary">
          <Icon className="size-5" />
        </span>
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-heading text-sm font-medium tracking-tight">
              {tool.name}
            </h4>
            {tool.projectDependent ? (
              <span className="rounded-md bg-muted px-1.5 py-0.5 text-[0.65rem] font-medium text-muted-foreground">
                {t('testing.projectDependent')}
              </span>
            ) : null}
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {t(`testing.tools.${tool.id}`)}
          </p>
        </div>
      </div>
    </li>
  )
}

export function TestingQaSection() {
  const { t } = useTranslation('skills')
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    // Reduced-motion users stay readable via motion-reduce utilities;
    // only animate entrance when motion is allowed.
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="testing-qa"
      aria-labelledby="testing-qa-heading"
      className="mt-12 scroll-mt-24 space-y-8 rounded-xl border border-border/80 bg-card/40 p-5 sm:p-6"
    >
      <div className="max-w-3xl space-y-2">
        <h2
          id="testing-qa-heading"
          className="font-heading text-lg font-medium tracking-tight sm:text-xl"
        >
          {t('testing.title')}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t('testing.description')}
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="font-heading text-sm font-medium tracking-tight text-foreground/90">
          {t('testing.categoriesTitle')}
        </h3>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {testingCategories.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id]

            return (
              <li
                key={category.id}
                className={cn(
                  'flex gap-3 rounded-xl border border-border/70 bg-background/40 px-4 py-3',
                  'motion-safe:transition-[opacity,transform] motion-safe:duration-500 motion-safe:ease-out',
                  visible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-2 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100',
                )}
                style={{
                  transitionDelay: visible ? `${index * 45}ms` : '0ms',
                }}
              >
                <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-medium tracking-tight">
                    {t(`testing.categories.${category.id}.title`)}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {t(`testing.categories.${category.id}.description`)}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {testingPlatforms.map((platform) => {
          const PlatformIcon = PLATFORM_ICONS[platform.id]

          return (
            <section
              key={platform.id}
              aria-labelledby={`testing-platform-${platform.id}-heading`}
              className="space-y-4"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-card text-primary">
                  <PlatformIcon className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 space-y-1">
                  <h3
                    id={`testing-platform-${platform.id}-heading`}
                    className="font-heading text-base font-medium tracking-tight"
                  >
                    {t(`testing.platforms.${platform.id}.title`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`testing.platforms.${platform.id}.description`)}
                  </p>
                </div>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {platform.tools.map((tool, index) => (
                  <TestingToolCard
                    key={`${platform.id}-${tool.id}`}
                    tool={tool}
                    visible={visible}
                    index={index}
                  />
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <p className="border-t border-border/70 pt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
        {t('testing.note')}
      </p>
    </section>
  )
}
