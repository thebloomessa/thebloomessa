import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { CTA, Instagram, Chat, Call, Ornament, Spark } from "./ornaments";
import { articles, readingTime } from "@/content/articles";
import { questions } from "@/content/site";
import { Crumbs } from "@/lib/seo";
export function Founder({ full = false }: { full?: boolean }) {
  const Heading = full ? "h1" : "h2";
  return (
    <section className={"founder" + (full ? " standalone" : "")}>
      <div className="wrap">
        {full && <Crumbs name="About" path="/about" />}
        <div className="split">
          <div className="garden-arch">
            <Image
              loading={full ? "eager" : "lazy"}
              alt="A winding garden path through a flower-covered arch, an illustration for Kanchan’s letter"
              width={331}
              height={502}
              unoptimized
              src="/cards/garden.webp"
            />
            <Spark />
          </div>
          <div className="letter">
            <div className="label">Meet the founder</div>
            <Heading>
              Hi, I’m <em>Kanchan.</em>
            </Heading>
            <p>
              For a long time, I felt disconnected from myself. I knew how to keep going, but I didn’t always
              know how to listen to what I needed.
            </p>
            <p>
              My own journey of reconnecting with myself inspired me to create The Bloomessa. Here you can
              slow down, explore your questions and reconnect with your own voice.
            </p>
            {full && (
              <>
                <p>
                  I remember how often I’d say yes before I’d even noticed how I felt. Little by little, I
                  began to pay attention to that pause before an answer.
                </p>
                <h2>
                  How we work <em>together</em>
                </h2>
                <p>
                  I offer online tarot readings and intuitive guidance. Sometimes we start with the picture on
                  a card. Sometimes we start with a choice you keep circling back to. You can bring just one
                  question, take a break or tell me when an idea doesn’t feel like you.
                </p>
                <p>My hope is that there’s enough quiet in our conversation for you to hear yourself.</p>
              </>
            )}
            <p>You are welcome here, exactly as you are.</p>
            <p className="signature">
              With love,<span>Kanchan</span>
            </p>
            <div className="actions">
              <CTA href={full ? "/offerings" : "/about"} className="inline-link">
                {full ? "Explore Offerings" : "Discover My Story"}
              </CTA>
              <Instagram />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Journal({ full = false }: { full?: boolean }) {
  const Heading = full ? "h1" : "h2",
    Title = full ? "h2" : "h3";
  return (
    <section className={"journal ivory" + (full ? " standalone" : "")}>
      <div className="wrap">
        {full && <Crumbs path="/journal" name="Journal" />}
        <div className="section-head">
          <div>
            <div className="label">The journal</div>
            <Heading>
              Letters from <em>Bloomessa.</em>
            </Heading>
          </div>
          <p>Thoughts, reflections and little reminders for your journey.</p>
        </div>
        <div className="letters">
          {(full ? articles : articles.slice(0, 3)).map((a) => (
            <Link key={a.slug} className="teaser" href={"/journal/" + a.slug}>
              <div className="cover">
                <Image
                  loading={full && a === articles[0] ? "eager" : "lazy"}
                  width={617}
                  height={617}
                  alt={a.alt}
                  src={"/art/" + a.image + ".webp"}
                  sizes="(max-width: 760px) 87vw,(max-width: 1400px) 44vw,620px"
                />
              </div>
              <div>
                <div className="label">
                  {a.category} <Spark /> {readingTime(a)}
                </div>
                <Title>{a.title}</Title>
                <p>{a.description}</p>
                <span className="inline-link">
                  Read the letter <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          ))}
        </div>
        {!full && (
          <CTA href="/journal" className="btn">
            Explore the Journal
          </CTA>
        )}
      </div>
    </section>
  );
}
export function FAQ() {
  return (
    <section className="questions">
      <div className="wrap split">
        <div>
          <div className="label">Before we meet</div>
          <h2>
            Things you may
            <br />
            <em>be wondering.</em>
          </h2>
          <CTA href="/contact" className="inline-link">
            Ask a Question
          </CTA>
        </div>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Plus size={20} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Sunrise() {
  return (
    <section className="sunrise">
      <div className="wrap">
        <Ornament />
        <h2>
          Whenever you’re ready,
          <br />
          <em>the door is open.</em>
        </h2>
        <p>
          Take your time. Explore your options. <br />
          Choose what feels right for you.
        </p>
        <div className="actions">
          <CTA href="/contact" className="btn dark">
            Book a Session
          </CTA>
          <Chat />
        </div>
        <div className="actions">
          <Instagram>Connect on Instagram</Instagram>
          <Call />
        </div>
      </div>
    </section>
  );
}
