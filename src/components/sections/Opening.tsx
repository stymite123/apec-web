import { FilmWall } from "@/components/sections/FilmWall";
import { ShapeLink } from "@/components/ui/shape-link";
import { site } from "@/content/site";
import { team } from "@/content/team";
import { accentVars } from "@/lib/accent";

/** First screen: the title, then the five themselves (DECISIONS 2027-01-01, cinema). */
export function Opening() {
  const [first, second, third, fourth] = site.headline.lines;
  const [meet, start] = site.heroCtas;
  const { team: people, manifesto } = site.sections;

  return (
    <>
      <section
        data-theme="mono"
        aria-labelledby="hero-title"
        className="grid grid-rows-[auto_1fr] bg-night-950 wide:h-[calc(100svh-var(--nav-height))] wide:min-h-[620px] md:tall:min-h-[calc(100svh-var(--nav-height))]"
      >
        <div className="container-site grid items-end gap-x-12 gap-y-6 pt-6 pb-6 wide:grid-cols-[1fr_auto] wide:pt-8">
          <h1
            id="hero-title"
            className="type-display text-[15vw] leading-[0.84] text-star uppercase wide:text-[min(6.5vw,15svh,5.9rem)]"
          >
            <span className="block">
              {first} <span className="tall:block">{second} </span>
            </span>
            <span className="block">
              {third} <span className="tall:block">{fourth}</span>
            </span>
          </h1>
          <div className="grid gap-5 wide:max-w-[19rem] wide:pb-2 md:tall:grid-cols-[minmax(0,1fr)_auto] md:tall:items-end">
            <p className="max-w-[46ch] text-[16px] leading-[1.5] text-grey-300">
              {site.subheadline}
            </p>
            <div className="flex flex-wrap gap-3 md:tall:flex-nowrap">
              {start && <ShapeLink href={start.href}>{start.label}</ShapeLink>}
              {meet && (
                <ShapeLink href={meet.href} variant="outline" className="wide:hidden">
                  {meet.label}
                </ShapeLink>
              )}
            </div>
          </div>
        </div>
        <FilmWall
          id={people.id}
          label={people.title}
          labels={{ play: "Play the films", pause: "Pause the films" }}
          slats={team.map((member) => ({
            slug: member.slug,
            name: member.name,
            role: member.role,
            video: member.film.video,
            poster: member.film.poster,
            style: { ...accentVars(member.accent), "--face": member.film.face } as object,
          }))}
        />
      </section>

      <section
        data-theme="mono"
        aria-label={manifesto.lines.join(" ")}
        className="bg-night-950 py-32 md:py-48"
      >
        <div className="container-site">
          {manifesto.lines.map((line) => (
            <p
              key={line}
              className="read-word type-display text-[clamp(3.4rem,13.4vw,15rem)] leading-[0.9] text-star uppercase [--dim:0.42]"
            >
              {line}
            </p>
          ))}
        </div>
      </section>
    </>
  );
}
