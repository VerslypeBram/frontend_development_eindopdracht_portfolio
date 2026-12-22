import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import FadeIn from '@/app/components/common/FadeIn'
import Tag from '@/app/components/common/Tag'
import type { Project } from '@/app/types'

/** Tags shown per project on the homepage; the case page lists them all */
const MAX_TAGS = 4

function ProjectTags({ tags }: { tags?: string[] }) {
  const names = (tags ?? []).filter(Boolean)
  if (names.length === 0) return null

  const shown = names.slice(0, MAX_TAGS)
  const hidden = names.length - shown.length

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      {shown.map((tag, i) => (
        <Tag key={`${tag}-${i}`}>{tag}</Tag>
      ))}
      {hidden > 0 && (
        <span className="text-sm text-neutral-500 dark:text-neutral-400">
          +{hidden} more
        </span>
      )}
    </div>
  )
}

function ProjectRow({
  project,
  featured,
}: {
  project: Project
  featured: boolean
}) {
  const titleId = `project-${project._id}`

  const content = (
    <div
      className={`grid items-center gap-6 md:gap-10 ${
        featured ? 'md:grid-cols-[7fr_5fr]' : 'md:grid-cols-[5fr_7fr]'
      }`}
    >
      {project.cloudinaryUrl && (
        <div
          className={`relative w-full overflow-hidden rounded-xl bg-neutral-200 dark:bg-white/5 ${
            featured ? 'aspect-16/10' : 'aspect-16/10 md:aspect-4/3'
          }`}
        >
          <Image
            src={project.cloudinaryUrl}
            alt={project.imageAlt || `Screenshot of ${project.title}`}
            fill
            sizes={
              featured
                ? '(min-width: 1152px) 640px, (min-width: 768px) 56vw, 100vw'
                : '(min-width: 1152px) 440px, (min-width: 768px) 38vw, 100vw'
            }
            quality={80}
            className="object-cover transition-transform duration-500 motion-safe:group-hover/project:scale-[1.03]"
          />
        </div>
      )}

      <div>
        <h3
          id={titleId}
          className={`font-heading font-bold tracking-tight text-neutral-900 dark:text-white ${
            featured ? 'text-3xl md:text-4xl' : 'text-2xl'
          }`}
        >
          {project.title}
        </h3>
        <p
          className={`mt-3 max-w-prose leading-relaxed text-neutral-600 dark:text-neutral-300 ${
            featured ? 'text-base md:text-lg' : 'text-base'
          }`}
        >
          {project.description}
        </p>

        <ProjectTags tags={project.tags} />

        {project.slug && (
          <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-amber-700 dark:text-amber-500">
            View project
            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover/project:translate-x-1"
            />
          </span>
        )}
      </div>
    </div>
  )

  return (
    <li
      className={
        featured
          ? 'pb-12 md:pb-16'
          : 'border-t border-neutral-200 py-10 md:py-12 dark:border-white/10'
      }
    >
      <FadeIn amount={0.15}>
        {project.slug ? (
          <Link
            href={`/projects/${project.slug}`}
            aria-labelledby={titleId}
            className="group/project block rounded-xl focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-8 focus-visible:ring-offset-neutral-100 focus-visible:outline-none dark:focus-visible:ring-offset-neutral-900"
          >
            {content}
          </Link>
        ) : (
          content
        )}
      </FadeIn>
    </li>
  )
}

/** Vertical project list: the first project large, the rest as rows */
export default function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="mx-auto max-w-6xl px-6">
      {projects.map((project, i) => (
        <ProjectRow key={project._id} project={project} featured={i === 0} />
      ))}
    </ul>
  )
}
