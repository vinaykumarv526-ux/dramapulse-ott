export interface Episode {
  id: number;
  number: number;
  title: string;
  duration: string;
  isFree: boolean;
  hook: string;
  cliffhanger: string;
  videoUrl: string;
  thumbnail: string;
}

export interface Series {
  id: string;
  title: string;
  genre: string;
  tagline: string;
  synopsis: string;
  coverImage: string;
  totalEpisodes: number;
  freeEpisodesCount: number;
  views: string;
  rating: number;
  aiCast: string[];
  isCompletelyFree?: boolean;
  episodes: Episode[];
}

// Helper to generate a completely free drama series with zero paywall
export function generateFreeSeriesEpisodes(seriesTitle: string, baseThumbnail: string, count: number = 20): Episode[] {
  const sampleVideos = [
    "/videos/episode1.mp4",
    "/videos/episode2.mp4",
    "/videos/episode3.mp4",
    "/videos/episode4.mp4",
    "/videos/episode5.mp4"
  ];
  const episodeHooks = [
    "The Serendipitous Encounter",
    "Letters Left Behind",
    "A Glimpse of the Past",
    "Midnight Confession",
    "The Hidden Truth Unveiled"
  ];

  const episodes: Episode[] = [];
  for (let i = 1; i <= count; i++) {
    episodes.push({
      id: 2000 + i,
      number: i,
      title: `Ep ${i}: ${episodeHooks[(i - 1) % episodeHooks.length]}`,
      duration: "1m 15s",
      isFree: true, // 100% FREE - ALL EPISODES UNLOCKED!
      hook: `Episode ${i} of ${seriesTitle}. Free to watch without any subscription.`,
      cliffhanger: `Stream the next episode free on DramaPulse!`,
      videoUrl: sampleVideos[(i - 1) % sampleVideos.length],
      thumbnail: baseThumbnail
    });
  }
  return episodes;
}

// Helper to generate 100 episodes for a series
export function generateEpisodesForSeries(seriesTitle: string, baseThumbnail: string): Episode[] {
  const sampleVideos = [
    "/videos/episode1.mp4",
    "/videos/episode2.mp4",
    "/videos/episode3.mp4",
    "/videos/episode4.mp4",
    "/videos/episode5.mp4"
  ];

  const episodeHooks = [
    "The Humiliating Divorce",
    "Slap at the Charity Gala",
    "The True Identity Exposed",
    "Forbidden Touch in the Elevator",
    "The DNA Test Result",
    "Billionaire Father Arrives",
    "The Secret Contract Revealed",
    "Revenge Begins Tonight",
    "Begging in the Rain",
    "The Chairman Kneels"
  ];

  const episodes: Episode[] = [];
  for (let i = 1; i <= 100; i++) {
    const isFree = i <= 5;
    const hookName = episodeHooks[(i - 1) % episodeHooks.length];
    episodes.push({
      id: i,
      number: i,
      title: `Ep ${i}: ${hookName}`,
      duration: `${Math.floor(65 + (i * 7) % 45)}s`,
      isFree,
      hook: `Shocking turning point in ${seriesTitle} scene ${i}.`,
      cliffhanger: `Will the secret be revealed before the contract expires?`,
      videoUrl: sampleVideos[(i - 1) % sampleVideos.length],
      thumbnail: baseThumbnail
    });
  }
  return episodes;
}

export const sampleSeriesList: Series[] = [
  {
    id: "billionaires-hidden-heiress",
    title: "The Billionaire's Hidden Heiress",
    genre: "Revenge & Romance",
    tagline: "Dumped by her arrogant husband, she reveals she owns his entire empire.",
    synopsis: "For three years, Sarah kept her identity secret as a devoted housewife. When her CEO husband throws divorce papers in her face to marry a socialite, Sarah takes back the $50 Billion conglomerate.",
    coverImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    totalEpisodes: 100,
    freeEpisodesCount: 5,
    views: "2.4M",
    rating: 4.9,
    aiCast: ["Sarah Hastings (AI Model Kling v1.5)", "Alexander Vance (AI Model MiniMax)", "Evelyn Vance (AI Model Runway)"],
    episodes: generateEpisodesForSeries("The Billionaire's Hidden Heiress", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80")
  },
  {
    id: "reborn-ceo-vengeance",
    title: "Reborn: The CEO's True Love",
    genre: "Rebirth & Revenge",
    tagline: "She died betrayed in a burning warehouse. Now she is back 5 years in the past.",
    synopsis: "Given a second chance at life, Maya vows to destroy the stepsister who betrayed her and protect the cold-blooded CEO who died trying to save her in her previous life.",
    coverImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    totalEpisodes: 100,
    freeEpisodesCount: 5,
    views: "1.8M",
    rating: 4.8,
    aiCast: ["Maya Lin (AI Model Kling v1.5)", "Damian Thorne (AI Model Luma)", "Sophia Lin (AI Model MiniMax)"],
    episodes: generateEpisodesForSeries("Reborn: The CEO's True Love", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80")
  },
  {
    id: "god-of-war-underdog",
    title: "Underdog: God of War Unmasked",
    genre: "Action & Underdog",
    tagline: "They called him a penniless cleaner. They didn't know he commanded 100,000 soldiers.",
    synopsis: "Returning in secret to care for his sick daughter, Supreme Commander Ryan is ridiculed by his in-laws until ten armored helicopters land outside the family banquet.",
    coverImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    totalEpisodes: 100,
    freeEpisodesCount: 5,
    views: "3.1M",
    rating: 4.9,
    aiCast: ["Ryan Hayes (AI Model Kling v1.5)", "General Drake (AI Model Runway)", "Chloe Vance (AI Model MiniMax)"],
    episodes: generateEpisodesForSeries("Underdog: God of War Unmasked", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80")
  },
  {
    id: "destinys-crossroads-free",
    title: "Destiny's Crossroads",
    genre: "Romance & Destiny (100% Free Drama)",
    tagline: "Watch all 20 episodes completely free. No subscription required.",
    synopsis: "Two strangers exchange lost letters in a bustling train station, unaware their families share a 30-year secret. Stream every episode free of charge with zero paywall.",
    coverImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    totalEpisodes: 20,
    freeEpisodesCount: 20,
    isCompletelyFree: true,
    views: "4.8M",
    rating: 5.0,
    aiCast: ["Elena Rostova (AI Model Kling v1.5)", "Lucas Wright (AI Model MiniMax)"],
    episodes: generateFreeSeriesEpisodes("Destiny's Crossroads", "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80", 20)
  }
];
