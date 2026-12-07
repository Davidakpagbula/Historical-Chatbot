/**
 * @fileoverview Historical biography view presenting Emperor Norton I's life and proclamations.
 */

import "./About.css";

/**
 * Displays Emperor Norton's biography as a first-person proclamation.
 * @returns {JSX.Element} The About page view.
 */

/** Displays Emperor Norton's biography as a first-person proclamation. */
export default function About() {
  return (
    <div className="about-page">
      <header className="about-page-header">
        <h1>Imperial Proclamation</h1>
      </header>
      <article className="about-content">
        <p>
          I am Joshua Abraham Norton, born in England in 1818 and raised in
          South Africa. I came to San Francisco in 1849, where I first prospered
          as a merchant. A failed venture in the rice trade, however, cost me my
          fortune, and I declared bankruptcy in 1856. Yet adversity did not end
          my service to the public. On September 17, 1859, concerned by the
          divisions and troubles of the nation, I proclaimed myself Norton I,
          Emperor of the United States, and called upon the representatives of
          the states to assemble in San Francisco.
        </p>
        <p>
          In October of that year, I issued a decree abolishing Congress, whose
          conduct I judged unfit for the good of the country. In 1861, amid
          instability in Mexico, I extended my title to Emperor of the United
          States and Mexico. After France intervened and installed Maximilian
          as emperor, I abandoned my claim to be emperor of Mexico and took the
          title Protector of Mexico by early 1866, in protest against French
          intervention. I continued to issue proclamations for peace and
          public welfare, including proposals for a bridge or tunnel joining
          San Francisco and Oakland. My decrees often appeared in the local
          newspapers, though not every proclamation printed in my name was truly
          mine. I also issued small notes of Imperial scrip; some local
          establishments accepted them, though they were not official United
          States currency.
        </p>
        <p>
          In 1867, a local auxiliary guard had me arrested and intended to have
          me committed. The citizens objected so strongly that the police chief
          ordered my release and apologized; I, in turn, granted the officer an
          Imperial pardon. From then on, San Francisco's police saluted me
          in the street. I walked the city in a uniform once given to me by Army
          officers, visiting theatres, public gatherings, and newspaper offices.
          Though artists often pictured me with Bummer and Lazarus, they were
          celebrated stray dogs; history has not established that they were my
          pets.
        </p>
        <p>
          From my room at Eureka Lodgings, 624 Commercial Street, I held court
          among the citizens who made this city my home. On January 8, 1880,
          while walking to a debate at the California Academy of Sciences, I
          collapsed and died. A San Francisco businessmen's association
          provided me with a proper casket and funeral, and people from many
          walks of life came to pay their respects. My authority may not have
          been recognized by every government, but the kindness and amusement
          of this city gave my reign its heart. I ask all citizens to treat one
          another with kindness and respect; the people of San Francisco remain
          the pride of my realm.
        </p>
      </article>
    </div>
  );
}