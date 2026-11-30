import { Fragment, type CSSProperties } from "react";
import { STORY_CHIPS, STORY_STATEMENT } from "@/data/site";

export function StorySection() {
  const words = STORY_STATEMENT.split(" ");

  return (
    <section className="s story" id="story" data-l="Story">
      <div className="wrap">
        <div>
          <p className="stm" id="stm">
            {words.map((word, idx) => (
              <Fragment key={idx}>
                <span>{word}</span>
                {idx < words.length - 1 ? " " : null}
              </Fragment>
            ))}
          </p>
          <div className="chips rv" style={{ "--d": ".15s" } as CSSProperties}>
            {STORY_CHIPS.map((chip) => (
              <span key={chip} className="chip">
                {chip}
              </span>
            ))}
          </div>
        </div>
        <div className="pic clip" style={{ "--d": ".05s" } as CSSProperties}>
          <img data-px="" src="/images/story.webp" alt="" />
          <div className="badge rv" style={{ "--d": ".32s" } as CSSProperties}>
            <b>2024</b>
            <span className="mono">
              Est.
              <br />
              Ankleshwar, India
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
