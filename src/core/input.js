export class Input {
  constructor() {
    this.keys = new Set();
    this.touch = { left: false, right: false, gas: false, brake: false, hand: false };
    this.tilt = 0;
    this.tiltOn = false;
    this.tiltDead = 0.10;
    this.events = [];

    window.addEventListener('keydown', (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
      this.keys.add(e.key.toLowerCase());
      if (e.key.toLowerCase() === 'c') this.events.push('camera');
      if (e.key.toLowerCase() === 'r') this.events.push('reset');
      if (e.key.toLowerCase() === 'h') this.events.push('horn');
      if (e.key.toLowerCase() === 'f') this.events.push('exit');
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
    const exitBtn = document.getElementById('btn-exit');
    if (exitBtn) exitBtn.addEventListener('click', () => this.events.push('exit'));
    const tiltBtn = document.getElementById('btn-tilt');
    if (tiltBtn) tiltBtn.addEventListener('click', () => this.events.push('tilt'));

    // تحكم بالميلان: بنقرا جاما الجهاز ونحوّلها لزاوية دركسيون
    this._onOrient = (e) => {
      if (!this.tiltOn) return;
      let g = (typeof e.gamma === 'number') ? e.gamma : 0;
      if (e.screenOrientation && typeof e.screenOrientation.angle === 'number') {
        const a = e.screenOrientation.angle;
        if (a === 90) g = -g;
      }
      const dead = 3.5;
      const max = 26;
      let v = 0;
      if (Math.abs(g) > dead) v = (g - Math.sign(g) * dead) / (max - dead);
      this.tilt = Math.max(-1, Math.min(1, v));
    };
    window.addEventListener('deviceorientation', this._onOrient);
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
    const keys = (left ? 1 : 0) - (right ? 1 : 0);
    if (this.tiltOn && Math.abs(this.tilt) > 0.06) return -this.tilt;
    return keys;
  }
  get handbrake() {
    return this.keys.has(' ') || this.touch.hand;
  }
  async enableTilt() {
    try {
      const D = window.DeviceOrientationEvent;
      if (!D) return 'unsupported';
      if (typeof D.requestPermission === 'function') {
        const r = await D.requestPermission();
        if (r !== 'granted') return 'denied';
      }
      this.tiltOn = true;
      return 'on';
    } catch (e) {
      return 'error';
    }
  }
  disableTilt() {
    this.tiltOn = false;
    this.tilt = 0;
  }

  drain() {
    const e = this.events;
    this.events = [];
    return e;
  }
}
