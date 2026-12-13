const cache: Record<string, HTMLAudioElement> = {};

function play(src: string) {
  if (typeof window === "undefined") return;

  cache[src] ??= new Audio(src);
  const audio = cache[src];
  audio.currentTime = 0;
  void audio.play().catch(() => {
    // Browsers may block playback before a user gesture; ignore.
  });
}

export function playCorrect() {
  play("/sounds/correct.mp3");
}

export function playWrong() {
  play("/sounds/wrong.mp3");
}
