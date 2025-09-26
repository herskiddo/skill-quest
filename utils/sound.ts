// A central place to manage sound effects for the application.
// This implementation uses the Web Audio API for greater reliability and performance,
// especially in game-like contexts, and to comply with modern browser autoplay policies.

const SOUND_URLS = {
  login: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_sounds_button1.wav',
  correctAnswer: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_sounds_powerup18.wav',
  wrongAnswer: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_sounds_error1.wav',
  pointGain: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_coin_double1.wav',
  certificate: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_sounds_fanfare2.wav',
  plant: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_exp_short_hard2.wav',
  water: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_movement_jump1.wav',
  harvest: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_weapon_singleshot5.wav',
  levelUp: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_sounds_fanfare3.wav',
  placePiece: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_sounds_Blip6.wav',
  puzzleSolved: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_stage_clear.wav',
  placeBlock: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_sounds_Blip7.wav',
  fruitSlice: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_weapon_singleshot15.wav',
  bombExplode: 'https://cdn.jsdelivr.net/gh/Pixel-Guy/Gb-Sfx-Lib/Wav/sfx_exp_long6.wav',
};

let audioContext: AudioContext | null = null;
const audioBuffers: { [key: string]: AudioBuffer } = {};

// Initializes the AudioContext. Must be called after a user interaction.
const initAudioContext = () => {
  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (e) {
      console.error("Web Audio API is not supported in this browser.");
      return false;
    }
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
  return true;
};

const loadSounds = () => {
    if (!initAudioContext() || Object.keys(audioBuffers).length > 0) return; // Don't re-initialize or re-load

    Object.entries(SOUND_URLS).forEach(([key, url]) => {
        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.arrayBuffer();
            })
            .then(arrayBuffer => audioContext!.decodeAudioData(arrayBuffer))
            .then(decodedData => {
                audioBuffers[key] = decodedData;
            })
            .catch(err => console.error(`Failed to load sound: ${key}`, err));
    });
};

// This listener will run on the first user click, touch, or keypress.
const firstInteractionHandler = () => {
    loadSounds();
    window.removeEventListener('click', firstInteractionHandler);
    window.removeEventListener('keydown', firstInteractionHandler);
    window.removeEventListener('touchstart', firstInteractionHandler);
};

window.addEventListener('click', firstInteractionHandler);
window.addEventListener('keydown', firstInteractionHandler);
window.addEventListener('touchstart', firstInteractionHandler);

/**
 * Plays a sound effect from the preloaded buffer.
 * @param soundName The name of the sound to play.
 */
export const playSound = (soundName: keyof typeof SOUND_URLS) => {
  // Attempt to resume context if it's suspended, in case interaction was missed.
  if (audioContext && audioContext.state === 'suspended') {
      audioContext.resume();
  }

  const buffer = audioBuffers[soundName];
  if (audioContext && buffer) {
    try {
      const source = audioContext.createBufferSource();
      source.buffer = buffer;

      const gainNode = audioContext.createGain();
      gainNode.gain.setValueAtTime(0.7, audioContext.currentTime);

      source.connect(gainNode);
      gainNode.connect(audioContext.destination);
      source.start(0);
    } catch (e) {
      console.error(`Error playing sound ${soundName}:`, e);
    }
  } else if (!audioContext) {
    // This can happen if a sound is triggered before any user interaction.
    // console.warn("AudioContext not initialized. Sound won't play until the first user interaction.");
  }
};