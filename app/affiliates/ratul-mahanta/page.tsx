import type {Metadata} from "next";
import Link from "next/link";
import {readFile} from "node:fs/promises";
import path from "node:path";
import {getInspireArticles} from "@/lib/inspire";
import type {RatulProfile} from "@/lib/ratul-profile";

const profilePath=path.resolve("data/unlisted/ratul-mahanta.json");
export const dynamic="force-dynamic";
export const metadata:Metadata={
  title:{absolute:"Ratul Mahanta — Research Collaborator | SAM Research Group"},
  description:"Unlisted scholarly profile of Dr Ratul Mahanta and his research collaborations, supervision and INSPIRE-indexed publications.",
  robots:{index:false,follow:false,noarchive:true,googleBot:{index:false,follow:false,noarchive:true}},
  alternates:{canonical:"/affiliates/ratul-mahanta/"},
};
export default async function Page(){
  const profile=JSON.parse(await readFile(profilePath,"utf8")) as RatulProfile;
  const inspire=await getInspireArticles(profile.inspire);
  const publications=inspire.articles;
  return <main className="container-site section-space">
    <nav className="mb-10 text-sm text-muted"><Link className="link-academic" href="/">SAM Research Group</Link><span className="mx-3">/</span>Research collaboration profile</nav>
    <section className="border-b academic-rule pb-12">
      <div className="grid gap-8 md:grid-cols-[140px_1fr] md:items-center">
        <div aria-hidden="true" className="flex h-36 w-36 items-center justify-center border academic-rule bg-slate-100 text-5xl font-serif text-navy dark:bg-slate-900">RM</div>
        <div>
          <div className="text-xs font-bold uppercase tracking-[.18em] text-accent">External Research Collaboration</div>
          <h1 className="mt-3 font-serif text-4xl tracking-tight md:text-5xl">{profile.name}</h1>
          <p className="mt-4 text-lg text-navy">{profile.role}</p>
          {profile.position && <p className="mt-2 text-sm leading-7 text-muted">{profile.position}</p>}
          {profile.affiliation && <p className="text-sm leading-7 text-muted">{profile.affiliation}</p>}
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <a className="link-academic" href={profile.inspire} rel="noopener noreferrer" target="_blank">INSPIRE-HEP author record</a>
            {profile.website && <a className="link-academic" href={profile.website} rel="noopener noreferrer" target="_blank">Research website</a>}
            {profile.email && <a className="link-academic" href={"mailto:"+profile.email}>Academic email</a>}
          </div>
        </div>
      </div>
    </section>
    <div className="grid gap-14 py-10 lg:grid-cols-[minmax(0,1.45fr)_minmax(240px,.65fr)]">
      <div className="space-y-14">
        <section>
          <h2 className="font-serif text-3xl">Research profile</h2>
          <p className="mt-5 whitespace-pre-line leading-8 text-muted">{profile.bio}</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl">Research collaboration & RSGI project</h2>
          <p className="mt-5 whitespace-pre-line leading-8 text-muted">{profile.research}</p>
          <a className="mt-4 inline-block text-sm link-academic" href="/projects/time-dependent-compactification/">SAM funded-project details</a>
        </section>
        {profile.supervision && <section>
          <h2 className="font-serif text-3xl">Undergraduate research supervision</h2>
          <p className="mt-5 whitespace-pre-line leading-8 text-muted">{profile.supervision}</p>
        </section>}
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-serif text-3xl">INSPIRE-indexed publications</h2>
            <a className="link-academic text-sm" href={profile.inspire} target="_blank" rel="noopener noreferrer">Full INSPIRE record</a>
          </div>
          {inspire.error
            ? <p className="mt-4 text-muted">The live publication list could not be retrieved during this build. See the linked INSPIRE author record for the full bibliography.</p>
            : <p className="mt-4 text-sm text-muted">All {publications.length} records returned by INSPIRE for this author at the time of publication. Citation counts and records can change.</p>}
          <div className="mt-5">
            {publications.map(p=><article className="border-t academic-rule py-5" key={p.id}>
              <div className="text-xs text-muted">{p.year || "Year not specified"} {p.journal ? "· "+p.journal : ""}</div>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-2 block font-serif text-xl leading-snug hover:text-accent">{p.title}</a>
              <p className="mt-2 text-sm leading-6 text-muted">{p.authors}</p>
              <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted">
                {p.arxiv && <a className="link-academic" href={"https://arxiv.org/abs/"+p.arxiv} target="_blank" rel="noopener noreferrer">arXiv:{p.arxiv}</a>}
                {p.doi && <a className="link-academic" href={"https://doi.org/"+p.doi} target="_blank" rel="noopener noreferrer">DOI</a>}
                {p.citations!==undefined && <span>INSPIRE citations: {p.citations}</span>}
              </div>
            </article>)}
          </div>
        </section>
      </div>
      <aside className="space-y-10">
        <section className="border-t-2 academic-rule pt-5">
          <h2 className="font-serif text-2xl">Research interests</h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-muted">
            {profile.interests.map(x=><li key={x} className="border-b academic-rule pb-2">{x}</li>)}
          </ul>
        </section>
        {profile.sources.length>0 && <section className="border-t-2 academic-rule pt-5">
          <h2 className="font-serif text-2xl">Sources & verification</h2>
          <div className="mt-4 space-y-3 text-sm">{profile.sources.map(s=><div key={s.url}><a className="link-academic" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></div>)}</div>
        </section>}
        <p className="border-t academic-rule pt-5 text-xs leading-6 text-muted">Provisional collaborator profile compiled from publicly available academic sources. Current appointment and full biography are subject to confirmation by Dr Mahanta. This page is not listed in the SAM member directory.</p>
      </aside>
    </div>
  </main>;
}
