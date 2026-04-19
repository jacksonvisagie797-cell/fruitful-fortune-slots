import { Howl } from 'howler';

class AudioManager {
  private music: Howl;
  private sfx: Record<string, Howl>;
  private muted: boolean = false;

  constructor() {
    this.music = new Howl({
      src: ['https://assets.mixkit.co/music/preview/mixkit-electronic-leisure-273.mp3'],
      loop: true,
      volume: 0.3,
      html5: true
    });

    this.sfx = {
      click: new Howl({ src: ['https://assets.mixkit.co/sfx/preview/mixkit-classic-click-1117.mp3'], volume: 0.5 }),
      win: new Howl({ src: ['https://assets.mixkit.co/sfx/preview/mixkit-casino-bling-payout-theme-1180.mp3'], volume: 0.6 }),
      scatter: new Howl({ src: ['https://assets.mixkit.co/sfx/preview/mixkit-magic-marimba-glissando-up-2365.mp3'], volume: 0.7 })
    };
  }

  playMusic() {
    if (!this.music.playing() && !this.muted) {
      this.music.play();
    }
  }

  playSfx(name: string) {
    if (this.muted) return;
    this.sfx[name]?.play();
  }

  setMute(mute: boolean) {
    this.muted = mute;
    if (mute) {
      this.music.pause();
    } else {
      this.music.play();
    }
  }
}

export const audioManager = new AudioManager();