import Image from "next/image";
import { certifications, coursework, education, jobs, me, otherJobs, projects, skills, type Project } from "@/data";

const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
const heading = "text-4xl sm:text-5xl";
const heroLink = "font-semibold underline decoration-coral decoration-2 underline-offset-4 hover:decoration-4";
const colours = ["bg-sky", "bg-blush", "bg-mint", "bg-lilac", "bg-blush", "bg-sky"];

function Shot({ project, sizes, className }: { project: Project; sizes: string; className: string }) {
  if (!project.image) return null;
  return (
    <div className={`relative overflow-hidden shadow-2xl shadow-night/25 transition-transform duration-300 group-hover:-translate-y-2 ${className}`}>
      <Image
        src={project.image.src}
        alt={project.image.alt}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: project.image.position ?? "50% 0%" }}
      />
    </div>
  );
}

function Details({ project }: { project: Project }) {
  return (
    <>
      {project.story.map((text) => <p key={text} className="mt-4">{text}</p>)}
      <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        {project.live && (
          <a className="rounded-full bg-ink px-6 py-2.5 font-semibold text-white hover:bg-indigo" href={project.live} aria-label={`Try ${project.name}`}>Try it</a>
        )}
        <a className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-4" href={project.code} aria-label={`Read the ${project.name} code`}>Read the code</a>
      </p>
      <p className="mt-5 text-base text-ink/80">Built with {project.stack.join(", ")}</p>
    </>
  );
}

export default function Home() {
  const [main, ...rest] = projects;
  const solo = rest.filter((p) => !p.team);
  const team = rest.filter((p) => p.team);

  return (
    <>
      <header className="on-dark overflow-hidden bg-indigo text-white">
        <div className={wrap}>
          <div className="grid gap-x-12 md:grid-cols-[1fr_300px] lg:grid-cols-[1fr_400px]">
            <div>
              <div className="flex flex-wrap justify-between gap-x-8 gap-y-1 py-6">
                <p className="font-bold">{me.name}</p>
                <nav aria-label="Main" className="flex gap-6">
                  <a className="hover:underline" href="#work">Work</a>
                  <a className="hover:underline" href="#experience">Experience</a>
                  <a className="hover:underline" href="#contact">Contact</a>
                </nav>
              </div>
              <h1 className="mt-12 text-[2.75rem] sm:text-6xl md:mt-16 lg:mt-20 lg:text-7xl">
                I spent ten years helping customers. <span className="block text-coral">Now I build the software.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg sm:text-xl">
                I&apos;m Emmanuel, a software engineer, AI engineer and data scientist in Lagos. I build full-stack web apps, AI tools
                and machine learning models, and I&apos;m looking for a remote job.
              </p>
              <p className="mt-9 mb-14 flex flex-wrap items-center gap-x-7 gap-y-4 md:mb-20 lg:mb-24">
                <a className="basis-full rounded-full bg-coral px-7 text-center sm:basis-auto py-3.5 font-bold text-ink hover:bg-white" href="/Emmanuel-Nduka-Eze-CV.pdf">Download my CV</a>
                <a className={heroLink} href={me.github}>GitHub</a>
                <a className={heroLink} href={me.linkedin}>LinkedIn</a>
              </p>
            </div>
            <div className="adire relative -mx-5 flex justify-center px-5 pt-12 sm:-mx-8 md:mx-0 md:w-[50vw] md:items-end md:justify-start md:px-0">
              <Image
                src="/emmanuel.jpg"
                alt="Emmanuel in glasses, a dark suit and a tie"
                width={460}
                height={460}
                preload
                sizes="(min-width: 1024px) 340px, 260px"
                className="w-64 rounded-t-full border-8 border-b-0 border-indigo md:ml-8 lg:w-[340px]"
              />
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="work" className={`${wrap} scroll-mt-4 py-20 sm:py-28`}>
          <h2 className={heading}>Things I&apos;ve built</h2>

          <article className="group mt-12 grid overflow-hidden rounded-3xl bg-gold lg:grid-cols-[5fr_6fr]">
            <div className="p-7 sm:p-10">
              <h3 className="text-3xl sm:text-4xl">{main.name}</h3>
              <Details project={main} />
            </div>
            <Shot project={main} sizes="(min-width: 1024px) 1000px, 100vw" className="ml-7 aspect-[8/5] rounded-tl-2xl sm:ml-10 lg:mt-10 lg:ml-0 lg:aspect-auto" />
          </article>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {solo.map((project, i) => (
              <article key={project.name} className={`group flex flex-col overflow-hidden rounded-3xl ${colours[i % colours.length]}`}>
                <div className="p-7 sm:p-9">
                  <h3 className="text-3xl">{project.name}</h3>
                  <Details project={project} />
                </div>
                <Shot project={project} sizes="(min-width: 768px) 530px, 100vw" className="mt-auto ml-7 aspect-[8/5] rounded-tl-2xl sm:ml-9" />
              </article>
            ))}
          </div>

          {team.map((project) => (
            <article key={project.name} className="mt-8 grid gap-x-10 rounded-3xl bg-mint p-7 sm:p-10 md:grid-cols-[1fr_2fr]">
              <div>
                <h3 className="text-3xl">{project.name}</h3>
                <p className="mt-2 font-semibold">Built with a team</p>
              </div>
              <div className="md:-mt-4"><Details project={project} /></div>
            </article>
          ))}
        </section>

        <section id="experience" className="scroll-mt-0 bg-sky/50 py-20 sm:py-28">
          <div className={wrap}>
            <h2 className={heading}>Where I&apos;ve worked</h2>
            <div className="mt-12">
              {jobs.map((job) => (
                <div key={job.title} className="grid gap-x-12 gap-y-4 border-t-2 border-indigo py-8 md:grid-cols-[2fr_3fr]">
                  <div>
                    <h3 className="text-2xl text-indigo">{job.title}</h3>
                    <p className="mt-2 text-soft">{job.company}<br />{job.dates}</p>
                  </div>
                  <ul className="list-disc space-y-2 pl-5 marker:text-coral">
                    {job.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              ))}
              <div className="grid gap-x-12 gap-y-4 border-t-2 border-indigo pt-8 md:grid-cols-[2fr_3fr]">
                <h3 className="text-2xl text-indigo">Other roles</h3>
                <ul className="space-y-3">
                  {otherJobs.map(([title, dates]) => <li key={title}>{title}<br /><span className="text-soft">{dates}</span></li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="on-dark bg-night py-20 text-white sm:py-28">
          <div className={`${wrap} grid gap-x-16 gap-y-16 md:grid-cols-[3fr_2fr]`}>
            <div>
              <h2 className={heading}>What I work with</h2>
              <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                {skills.map(([group, list]) => <div key={group}><dt className="font-bold text-gold">{group}</dt><dd className="mt-1">{list}</dd></div>)}
              </dl>
            </div>
            <div>
              <h2 className={heading}>What I&apos;ve studied</h2>
              <ul className="mt-10 space-y-4">
                {education.map(([degree, date]) => <li key={degree}><span className="font-bold text-gold">{degree}</span><br />{date}</li>)}
                <li><span className="font-bold text-gold">Courses at BYU-Idaho</span><br />{coursework}</li>
                {certifications.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-coral">
        <div className="adire h-24" />
        <div className={`${wrap} py-20 sm:py-28`}>
          <h2 className="text-5xl sm:text-7xl">Want to talk?</h2>
          <p className="mt-5 max-w-xl text-lg sm:text-xl">
            Email me about a job, or ask me how any of these projects work. I speak English and French.
          </p>
          <p className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 text-lg">
            <a className="rounded-full bg-ink px-7 py-3.5 font-bold text-white hover:bg-indigo" href={`mailto:${me.email}`}>{me.email}</a>
            <a className="font-semibold underline decoration-2 underline-offset-4 hover:decoration-4" href={me.linkedin}>LinkedIn</a>
          </p>
        </div>
      </footer>
    </>
  );
}
