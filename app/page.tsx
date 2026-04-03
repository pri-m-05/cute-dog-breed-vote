"use client";

import { useMemo, useState } from "react";

type DogBreed = {
  name: string;
  origin: string;
  description: string;
  votes: number;
  accent: string;
};

const initialBreeds: DogBreed[] = [
  {
    name: "Corgi",
    origin: "Wales",
    description: "Tiny legs, giant personality, and a smile that wins every poll.",
    votes: 128,
    accent: "#ffb86b"
  },
  {
    name: "Golden Retriever",
    origin: "Scotland",
    description: "Friendly, fluffy, and always ready for a victory lap.",
    votes: 116,
    accent: "#ffd166"
  },
  {
    name: "Shiba Inu",
    origin: "Japan",
    description: "A fox-like fluffball with legendary side-eye energy.",
    votes: 104,
    accent: "#ff8a65"
  },
  {
    name: "Pomeranian",
    origin: "Germany / Poland",
    description: "A pocket-sized cloud with a big leaderboard presence.",
    votes: 92,
    accent: "#f7a8c4"
  },
  {
    name: "Samoyed",
    origin: "Siberia",
    description: "The fluffiest grin in the competition, hands down.",
    votes: 87,
    accent: "#9adcf5"
  }
];

export default function HomePage() {
  const [breeds, setBreeds] = useState(initialBreeds);
  const [selectedBreed, setSelectedBreed] = useState(initialBreeds[0].name);

  const totalVotes = useMemo(
    () => breeds.reduce((sum, breed) => sum + breed.votes, 0),
    [breeds]
  );

  const topBreed = useMemo(
    () => [...breeds].sort((a, b) => b.votes - a.votes)[0],
    [breeds]
  );

  const handleVote = (breedName: string) => {
    setBreeds((current) =>
      current.map((breed) =>
        breed.name === breedName ? { ...breed, votes: breed.votes + 1 } : breed
      )
    );
    setSelectedBreed(breedName);
  };

  const sortedBreeds = [...breeds].sort((a, b) => b.votes - a.votes);
  const maxVotes = sortedBreeds[0]?.votes ?? 1;

  return (
    <main className="shell">
      <section className="hero panel">
        <div className="hero-copy">
          <div className="badge">Cute Dog Breed Vote</div>
          <h1>Vote for the cutest dog breed of the week</h1>
          <p className="lede">
            Tap your favorite pup to boost its score and watch the live leaderboard
            reshuffle in real time.
          </p>

          <div className="stats">
            <div className="stat-card">
              <span className="stat-label">Total votes</span>
              <strong>{totalVotes}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Current leader</span>
              <strong>{topBreed.name}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Your pick</span>
              <strong>{selectedBreed}</strong>
            </div>
          </div>
        </div>

        <div className="hero-card">
          <p className="hero-card-label">This week&apos;s top dog</p>
          <h2>{topBreed.name}</h2>
          <p>{topBreed.description}</p>
          <div className="hero-meter">
            <span style={{ width: `${(topBreed.votes / maxVotes) * 100}%`, background: topBreed.accent }} />
          </div>
          <p className="hero-meta">
            {topBreed.votes} votes · {topBreed.origin}
          </p>
        </div>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div>
            <div className="badge subtle">Interactive leaderboard</div>
            <h2>This week&apos;s top dogs</h2>
          </div>
          <p>Vote once, vote often, and help your favorite breed climb the chart.</p>
        </div>

        <div className="leaderboard">
          {sortedBreeds.map((breed, index) => {
            const percent = Math.max(8, Math.round((breed.votes / maxVotes) * 100));
            return (
              <article className="breed-row" key={breed.name}>
                <div className="rank">#{index + 1}</div>
                <div className="breed-info">
                  <div className="breed-title-row">
                    <h3>{breed.name}</h3>
                    <span className="origin">{breed.origin}</span>
                  </div>
                  <p>{breed.description}</p>
                  <div className="progress-track" aria-hidden="true">
                    <div
                      className="progress-fill"
                      style={{ width: `${percent}%`, background: breed.accent }}
                    />
                  </div>
                </div>
                <div className="vote-box">
                  <strong>{breed.votes}</strong>
                  <span>votes</span>
                  <button type="button" onClick={() => handleVote(breed.name)}>
                    Vote for {breed.name}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
