export class Input {
  constructor() {
    this.keys = new Set();
    this.touch = { left: false, right: false, gas: false, brake: false };
    this.events = [];

    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
      this.keys.add(e.key.toLowerCase());
      if (e.key.toLowerCase() === 'c') this.events.push('camera');
      if (e.key.toLowerCase() === 'r') this.events.push('reset');
      if (e.key.toLowerCase() === 'h') this.events.push('horn');
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.key.toLowerCase()));
    window.addEventListener('blur', () => this.keys.clear());

    document.querySelectorAll('[data-k]').forEach((el) => {
      const k = el.dataset.k;
      const on = (e) => { e.preventDefault(); this.touch[k] = true; el.classList.add('on'); };
      const off = (e) => { e.preventDefault(); this.touch[k] = false; el.classList.remove('on'); };
      el.addEventListener('pointerdown', on);
      el.addEventListener('pointerup', off);
      el.addEventListener('pointercancel', off);
      el.addEventListener('pointerleave', off);
    });

    const camBtn = document.getElementById('btn-cam');
    if (camBtn) camBtn.addEventListener('click', () => this.events.push('camera'));
  }

  get throttle() {
    const k = this.keys;
    return (k.has('w') || k.has('arrowup') || this.touch.gas) ? 1 : 0;
  }
  get brake() {
    const k = this.keys;
    return (k.has('s') || k.has('arrowdown') || this.touch.brake) ? 1 : 0;
  }
  get steer() {
    const k = this.keys;
    const left = k.has('a') || k.has('arrowleft') || this.touch.left;
    const right = k.has('d') || k.has('arrowright') || this.touch.right;
    return (left ? 1 : 0) - (right ? 1 : 0);
  }
  get handbrake() {
    return this.keys.has(' ');
  }

  drain() {
    const e = this.events;
    this.events = [];
    return e;
  }
}
