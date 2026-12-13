/**
 * Studio illustrations. Project the lens and sound surface onto transparent
 * canvases so the static site also works from disk and without WebGL.
 */
(() => {
  'use strict';

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const { PI, sin, cos } = Math;

  // Keep time local to each scene. A hidden tab or offscreen canvas does no work.
  function animate(canvas, render) {
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    let visible = !('IntersectionObserver' in window);
    let frame, previous, elapsed = 0;

    function tick(now) {
      const delta = previous ? Math.min((now - previous) / 1000, 0.08) : 0;
      if (!motion.matches) frame = requestAnimationFrame(tick);
      if (previous && delta < 0.03) return;
      previous = now;
      elapsed += delta;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      render(ctx, elapsed, delta);
      ctx.restore();
    }

    function refresh() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (!visible || document.hidden) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      frame = requestAnimationFrame(tick);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        refresh();
      }).observe(canvas);
    }
    window.addEventListener('resize', refresh);
    document.addEventListener('visibilitychange', refresh);
    motion.addEventListener('change', refresh);
    refresh();
  }

  function gradient(paint, colors) {
    colors.forEach(([at, color]) => paint.addColorStop(at, color));
    return paint;
  }

  function disc(ctx, radius, fill, x = 0, y = 0) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, PI * 2);
    ctx.fill();
  }

  const metal = [
    [0, '#171619'], [0.035, '#8c8681'], [0.075, '#4d4d51'], [0.21, '#242327'],
    [0.37, '#131315'], [0.64, '#090909'], [0.88, '#241a1b'], [0.97, '#633026'], [1, '#130e0d']
  ];
  const aluminum = [[0, '#35343a'], [0.1, '#fff'], [0.4, '#878386'], [0.62, '#282529'], [0.92, '#aa7d6d'], [1, '#433532']];
  const vermilion = [[0, '#851f18'], [0.1, '#ffab84'], [0.28, '#ff4827'], [0.72, '#ac180e'], [0.94, '#ff5b37'], [1, '#8d2514']];

  // Orthographic projection of a turned barrel. A point (r, angle, z) on
  // its surface projects to (r cos(angle) cos(yaw) - z sin(yaw), r sin(angle)).
  function barrel(ctx, yaw, focus) {
    const s = sin(yaw), c = cos(yaw);

    function cylinder(back, front, radius, finish = metal) {
      const rx = radius * c;
      ctx.fillStyle = gradient(ctx.createLinearGradient(0, -radius, 0, radius), finish);
      ctx.beginPath();
      ctx.ellipse(-back * s, 0, rx, radius, 0, -PI / 2, PI / 2);
      ctx.ellipse(-front * s, 0, rx, radius, 0, PI / 2, 1.5 * PI);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#101013';
      ctx.strokeStyle = '#ffffff35';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.ellipse(-front * s, 0, rx, radius, 0, 0, 2 * PI);
      ctx.fill();
      ctx.stroke();
    }

    // Grip ribs and engraved distances rotate with their respective rings.
    function ring(back, front, radius, rotation, marks) {
      cylinder(back, front, radius);
      const pitch = marks ? PI / 48 : PI / 64;
      for (let i = -64; i <= 64; i++) {
        const a = i * pitch + rotation;
        if (Math.abs(a) > PI / 2) continue;
        const x = radius * cos(a) * c - front * s;
        const y = radius * sin(a);
        const major = i % 5 === 0;
        const length = marks ? (major ? 11 : 5) : front - back;
        ctx.fillStyle = marks ? '#e9d9c4' : '#000b';
        ctx.fillRect(x, y, length * s, (marks ? 1.25 : 2.8) * cos(a));
        if (!marks) {
          ctx.fillStyle = '#ffffff30';
          ctx.fillRect(x, y, length * s, 0.8 * cos(a));
        } else if (major && Math.abs(a) < 1.4) {
          ctx.save();
          ctx.transform(s, 0, -c * sin(a), cos(a), x + 23 * s, y);
          ctx.font = 'bold 12px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(marks[i / 5 + 6] || '', 0, 4);
          ctx.restore();
        }
      }
    }

    cylinder(-134, -114, 63, aluminum);
    cylinder(-114, -109, 70);
    cylinder(-109, -74, 82);
    ctx.save();
    ctx.translate(82 * c, 0);
    ctx.scale(s, 1);
    ctx.fillStyle = '#faf2e5';
    ctx.font = 'bold 18px Arial';
    ctx.fillText('35', 85, 5);
    ctx.restore();
    ring(-74, -49, 89, -focus * 0.4);
    cylinder(-49, -45, 88, aluminum);
    cylinder(-45, -33, 90);
    ctx.fillStyle = '#ff4c30';
    ctx.fillRect(33 * s + 90 * c, -2, 12 * s, 4);
    ring(-33, 4, 90, focus, ['1', '1.2', '1.5', '2', '2.5', '3', '4', '5', '7', '10', '15', '30', '∞']);
    cylinder(4, 11, 92);
    ring(11, 61, 99, focus);
    cylinder(61, 69, 96);
    cylinder(69, 77, 101, vermilion);
    cylinder(77, 88, 102);
    cylinder(88, 91, 103, aluminum);
    cylinder(91, 104, 104);
    ctx.translate(-104 * s, 0);
    ctx.scale(c, 1);
  }

  function frontElement(ctx, yaw, aperture) {
    const rim = gradient(ctx.createLinearGradient(-42, -100, 38, 100), aluminum);
    disc(ctx, 104, rim);
    disc(ctx, 102, '#0e0d10');
    disc(ctx, 99, '#514e50');
    disc(ctx, 98, gradient(ctx.createLinearGradient(0, -98, 0, 98), [[0, '#2d2d32'], [0.6, '#100f11'], [1, '#221819']]));

    ctx.font = 'bold 9.5px Arial';
    ctx.fillStyle = '#e9e4dc';
    ctx.textAlign = 'center';
    function engrave(text, direction) {
      ctx.save();
      const step = direction * 0.098;
      ctx.rotate(-(text.length - 1) * step / 2);
      for (const letter of text) {
        ctx.fillText(letter, 0, 3 - direction * 89);
        ctx.rotate(step);
      }
      ctx.restore();
    }
    engrave('MEDIA MASHARIKI', 1);
    engrave('CINE PRIME   35mm   T1.5', -1);
    disc(ctx, 3, '#ff4829', -89);
    disc(ctx, 3, '#ff4829', 89);
    disc(ctx, 80, rim);
    for (let r = 79; r > 68; r -= 3) {
      disc(ctx, r, '#09090c');
      disc(ctx, r - 2, '#343237');
    }
    disc(ctx, 67, '#06050c');
    ctx.beginPath();
    ctx.arc(0, 0, 67, 0, 2 * PI);
    ctx.clip();

    // Recessed iris and internal elements shift behind the front glass.
    const offset = 16 * Math.tan(yaw);
    ctx.save();
    ctx.translate(offset, 0);
    disc(ctx, 65, '#322233');
    disc(ctx, 63, '#0a0a11');
    disc(ctx, 57, '#493b45');
    disc(ctx, 55, '#05050b');
    ctx.rotate(aperture * 0.8);
    const edge = 14 + 21 * aperture;
    const blade = 2 * PI / 9;
    const steel = gradient(ctx.createLinearGradient(8, 4, 45, -15), [[0, '#090912'], [0.8, '#373443'], [1, '#13131c']]);
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.moveTo(edge, 0);
      ctx.quadraticCurveTo(43, 0, 51 * cos(-blade), 51 * sin(-blade));
      ctx.arc(0, 0, 51, -blade, 0);
      ctx.quadraticCurveTo(43 * cos(blade), 43 * sin(blade), edge * cos(blade), edge * sin(blade));
      ctx.closePath();
      ctx.fillStyle = steel;
      ctx.fill();
      ctx.rotate(blade);
    }
    ctx.restore();

    disc(ctx, 67, gradient(ctx.createRadialGradient(0, 0, 4, 0, 0, 68), [
      [0, '#02020a'], [0.5, '#16215c28'], [0.79, '#75328144'], [0.93, '#ff552955'], [1, '#130622']
    ]));
    ctx.globalCompositeOperation = 'screen';
    const light = 38 * sin(yaw);
    ctx.translate(light - 20, -34);
    ctx.rotate(-0.48);
    ctx.scale(1, 0.42);
    disc(ctx, 60, gradient(ctx.createRadialGradient(0, 0, 1, 0, 0, 60), [
      [0, '#dddfff9c'], [0.45, '#5c87ff62'], [1, '#4643c900']
    ]));
    disc(ctx, 12, '#fff9', -18, -4);
    disc(ctx, 6, '#a3e1ffab', 4, -4);
    disc(ctx, 23, '#ff674433', -light, 147);
  }

  const lens = document.querySelector('.cinema-lens');
  if (lens) {
    let pointer = null;
    let yaw = 0.22, tilt = -0.32, focus = 0;

    function aim(event) {
      // A captured touch can travel outside the canvas during a swipe.
      pointer = {
        x: Math.min(1, Math.max(0, event.offsetX / lens.clientWidth)),
        y: Math.min(1, Math.max(0, event.offsetY / lens.clientHeight))
      };
    }
    lens.addEventListener('pointermove', aim);
    lens.addEventListener('pointerdown', aim);
    lens.addEventListener('pointerleave', () => { pointer = null; });
    lens.addEventListener('pointercancel', () => { pointer = null; });

    animate(lens, (ctx, time, delta) => {
      const follow = 1 - Math.exp(-delta * 5);
      const turn = pointer ? 1.16 - pointer.x : 0.73 + 0.23 * sin(time * 0.85);
      const pitch = pointer ? 0.48 * pointer.y - 0.46 : -0.23 + 0.07 * sin(time * 0.65);
      yaw += (turn - yaw) * follow;
      tilt += (pitch - tilt) * follow;
      focus += ((pointer ? pointer.x - 0.5 : 0.4 * sin(time * 1.3)) - focus) * follow;
      if (motion.matches) {
        yaw = 0.75;
        tilt = -0.24;
        focus = 0;
      }

      ctx.scale(lens.width / 480, lens.height / 360);
      ctx.translate(240, 174);
      disc(ctx, 195, gradient(ctx.createRadialGradient(0, 0, 42, 0, 0, 174), [
        [0, '#ff512778'], [0.72, '#ff451a21'], [1, '#ea442a00']
      ]));
      ctx.save();
      ctx.translate(0, 151);
      ctx.scale(1, 0.13);
      disc(ctx, 160, gradient(ctx.createRadialGradient(0, 0, 15, 0, 0, 160), [[0, '#000b'], [1, '#0000']]));
      ctx.restore();
      ctx.translate(0, 5 * sin(time * 1.6));
      ctx.scale(1.18, 1.18);
      ctx.rotate(tilt);
      barrel(ctx, yaw, focus);
      frontElement(ctx, yaw, 0.52 + focus * 0.86);
    });
  }

  const wave = document.getElementById('dolby-waveform-canvas');
  let phase = 0, amplitude = 0.34;
  animate(wave, (ctx, time, delta) => {
    const playing = wave.parentElement.classList.contains('is-playing');
    amplitude += ((playing ? 1 : 0.34) - amplitude) * (1 - Math.exp(-delta * 6));
    phase += delta * (playing ? 5 : 1.6);
    const w = wave.width, h = wave.height;
    ctx.translate(w / 2, h * 0.52);
    const color = gradient(ctx.createLinearGradient(-w / 2, 0, w / 2, 0), [
      [0, '#eb321600'], [0.15, '#ff4527'], [0.53, '#ffb79d'], [0.85, '#ff4527'], [1, '#eb321600']
    ]);

    // Draw from the far side of the surface. The more distant rows are narrower.
    ctx.strokeStyle = color;
    for (let row = 18; row >= 0; row--) {
      const z = row / 18;
      const scale = 1 / (1 + 0.35 * z);
      ctx.globalAlpha = (1 - z * 0.85) * 0.92;
      ctx.lineWidth = (row === 0 ? 1.8 : 0.85) * h / 112;
      ctx.beginPath();
      for (let column = 0; column <= 140; column++) {
        const x = column / 140;
        const signal = sin(x * 16 + phase - z * 4) + 0.48 * cos(x * 29 - phase * 1.4 + z * 2);
        const height = amplitude * signal * sin(x * PI) * 0.17;
        ctx.lineTo((x - 0.5) * w * scale, (0.19 - z * 0.39 - height) * h * scale);
      }
      ctx.stroke();
    }
  });
})();
