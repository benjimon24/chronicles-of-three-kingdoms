/** Two decks let the last phrase ring out while the next cue starts. */
export class ScorePlayer {
  private current?: HTMLAudioElement;
  private outgoing?: HTMLAudioElement;
  private timer?: number;
  private jump = '';
  private source = '';

  pause() {
    window.clearInterval(this.timer);
    this.outgoing?.pause();
    this.outgoing = undefined;
    this.current?.pause();
  }

  play(src:string, jump:string, position:number, volume:number, onError:()=>void) {
    const changed = this.source !== src;
    if (changed || this.current?.error) {
      window.clearInterval(this.timer);
      this.outgoing?.pause();
      this.outgoing = this.current?.paused ? undefined : this.current;
      this.current = new Audio(src);
      this.current.loop = true;
      this.current.volume = this.outgoing ? 0 : volume;
      this.source = src;
      this.jump = '';
    }
    const track = this.current;
    if (!track) return;
    if (!this.outgoing) track.volume = volume;
    // Never change pitch or tempo on automatic shot advances, even at 2× playback.
    if (this.jump !== jump) {
      this.jump = jump;
      const align = () => {
        if (track.duration > 0) track.currentTime = position % track.duration;
      };
      track.onloadedmetadata = align;
      if (track.readyState >= 1) align();
    }
    if (!track.paused) return;
    track.play().then(()=>{
      const previous = this.outgoing;
      if (!previous || this.current !== track || track.paused) return;
      const start = performance.now();
      const initial = previous.volume;
      this.timer = window.setInterval(() => {
        const fraction = Math.min(1,(performance.now()-start)/2200);
        track.volume = volume*fraction;
        previous.volume = initial*(1-fraction);
        if (fraction === 1) {
          window.clearInterval(this.timer);
          previous.pause();
          this.outgoing = undefined;
        }
      },40);
    }).catch(error=>{
      if (this.current===track && error.name!=='AbortError') {
        this.pause();
        onError();
      }
    });
  }
}
