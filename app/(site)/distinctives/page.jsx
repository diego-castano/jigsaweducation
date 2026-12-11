import Section from '../../../src/site/components/Section';
import PageHero from '../../../src/site/components/PageHero';
import CrossLinks from '../../../src/site/components/CrossLinks';
import Reveal from '../../../src/site/components/Reveal';
import { getSingleton, getCollection } from '../../../src/lib/content';
import { pageMetadata } from '../../../src/lib/page-metadata';
import Prose from '../../../src/site/components/Prose';

export async function generateMetadata() {
  const page = await getSingleton('page-distinctives');
  return pageMetadata(page, { canonical: '/distinctives' });
}

// Text alternates side down the column so the five rows never settle into a
// list. Strict alternation keeps it under the two-consecutive limit; the
// watermark numeral always takes the opposite edge.
const ROW_SIDES = ['left', 'right', 'left', 'right', 'left'];

function DistinctiveRow({ index, side, title, summary }) {
  const numeral = String(index + 1).padStart(2, '0');
  const textCol =
    side === 'left'
      ? 'col-span-12 lg:col-span-7 lg:col-start-1'
      : 'col-span-12 lg:col-span-7 lg:col-start-6';

  return (
    <Reveal as="li" delay={40} className="group border-t border-cream-300">
      <div className="row-sweep" style={{ '--sweep': 'var(--color-cream-100)' }}>
        <div className="relative py-11 lg:py-16">
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 select-none font-display leading-none text-cream-300 lg:block lg:text-[200px] transition-colors duration-500 motion-reduce:transition-none lg:group-hover:text-orange-500 ${
              side === 'left' ? 'right-0' : 'left-0'
            }`}
            style={{ fontVariationSettings: "'opsz' 72" }}
          >
            {numeral}
          </span>

          <div className="relative grid grid-cols-12 gap-x-6">
            <div
              className={`${textCol} transition-transform duration-[350ms] ease-[var(--ease-emphasized)] motion-reduce:transition-none lg:group-hover:translate-x-2`}
            >
              <span
                aria-hidden="true"
                className="mb-2 block font-display text-[56px] leading-none text-orange-500 lg:hidden"
                style={{ fontVariationSettings: "'opsz' 72" }}
              >
                {numeral}
              </span>
              <h3 className="font-display display-s text-2xl sm:text-3xl lg:text-[38px] text-navy-900 leading-[1.15] max-w-[30ch]">
                {title}
              </h3>
              <Prose
                text={summary}
                className="mt-5 max-w-[62ch] text-base lg:text-lg text-ink-700 leading-relaxed [&>p:first-child]:text-[19px] lg:[&>p:first-child]:text-[21px] [&>p:first-child]:leading-relaxed [&>p:first-child]:text-navy-900 [&>p:first-child]:font-normal [&_p+p]:mt-5"
              />
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export default async function DistinctivesPage() {
  const [page, ui, distinctives] = await Promise.all([
    getSingleton('page-distinctives'),
    getSingleton('ui-strings'),
    getCollection('distinctives')
  ]);

  // Feedback, 8 December 2026: everything from "The challenges are large and
  // complex" to "where we can have maximum impact" is gone (the challenge
  // paragraph, the statistics band and the display paragraph), so readers
  // reach the distinctives sooner. The paragraph that starts "We have
  // organisational distinctives" is now the banner's second paragraph.
  return (
    <>
      <PageHero
        title={page.heading}
        lede={page.introOne}
        more={page.preamble ? <p>{page.preamble}</p> : null}
      />

      {/* The five distinctives. Full-width rows, hairlines only, watermark
          numerals set whole beside the text. */}
      <section>
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10 pt-16 lg:pt-24">
          <Reveal>
            <h2 className="font-display display-m text-3xl sm:text-4xl lg:text-5xl text-navy-900 leading-[1.05]">
              {page.rowsHeading}
            </h2>
          </Reveal>
        </div>

        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10 mt-10 lg:mt-14">
          <ol>
            {distinctives.slice(0, 3).map((d, i) => (
              <DistinctiveRow
                key={d.slug}
                index={i}
                side={ROW_SIDES[i]}
                title={d.title}
                summary={d.summary}
              />
            ))}
          </ol>
        </div>

        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-10 mt-10 lg:mt-14">
          <ol start={4}>
            {distinctives.slice(3).map((d, i) => (
              <DistinctiveRow
                key={d.slug}
                index={i + 3}
                side={ROW_SIDES[i + 3]}
                title={d.title}
                summary={d.summary}
              />
            ))}
          </ol>
        </div>
      </section>

      <Section>
        <CrossLinks hrefs={['/approaches', '/technical-focus', '/team']} ui={ui} />
      </Section>
    </>
  );
}
