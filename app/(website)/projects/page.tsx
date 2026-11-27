import { PageIntro } from "@/components/page-intro"
import { ProjectList } from "@/components/project-list"
import { getProjects } from "@/lib/content"
import { Metadata } from "next"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Work",
  description: "Everything I've made that survived contact with real users. iOS apps, systems, ML.",
}

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <div className="pb-28">
      <PageIntro label="Work" title={"What I've made."}>
        No filler. Everything below taught me something I use every day.
      </PageIntro>

      <section className="pb-4">
        <Suspense fallback={<p className="meta">Loading…</p>}>
          <ProjectList projects={projects} />
        </Suspense>
      </section>
    </div>
  )
}
