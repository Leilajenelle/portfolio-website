// ID badges on a lanyard that swing. Visitors can drag the card; when they let go it swings back.
// A click or tap on the card makes it bounce.
// The badge waits hidden above the top of its section. When the section scrolls into view, the
// lanyard drops down from the top edge with the card on it, stretches a little, bounces softly and
// swings until it is still. Once the section is completely off the screen it quietly goes back up
// out of sight, ready to drop again next time.
// Markup: [data-badge] > [data-arm] > (.lanyard-strap, [data-card]).
//   data-text: the text the card must never cover.
// Visitors who turn motion off on their device see it hanging still.

const moving = matchMedia('(prefers-reduced-motion: no-preference)').matches;
const DROP_TIME = 0.9; // seconds from out of sight to where it hangs; bigger is slower
document.querySelectorAll<HTMLElement>('[data-badge]').forEach((badge) => {
	if (moving) swing(badge);
	else badge.removeAttribute('data-wait');
});

function swing(badge: HTMLElement) {
	const arm = badge.querySelector<HTMLElement>('[data-arm]')!;
	const card = badge.querySelector<HTMLElement>('[data-card]')!;
	const strap = badge.querySelector<HTMLElement>('.lanyard-strap')!;
	const section = badge.closest('section') ?? badge;
	const header = document.querySelector<HTMLElement>('header');
	const text = badge.dataset.text ? document.querySelector<HTMLElement>(badge.dataset.text) : null;
	const TILT = 0.1; // how far the card may tilt away from the strap

	// a: strap angle, b: card angle, y: height (below 0 it's pulled up past the top edge, out of
	// sight; above 0 the strap stretches). Angles are in radians; positive turns clockwise.
	let a = 0, va = 0, b = 0, vb = 0, y = 0, vy = 0, gravity = 0;
	let left = 0.3, right = 0.3; // how far it may swing each way (a swing to the left is a positive angle)
	let drag: { id: number; offset: number; samples: { t: number; a: number }[]; x0: number; y0: number } | null = null;
	let kick = 1; // which way the next bounce swings
	let frame = 0, last = 0;
	let shown = false; // dropped down, or waiting out of sight

	const pivot = () => {
		const r = badge.getBoundingClientRect();
		return { x: r.left + r.width / 2, y: r.top };
	};
	// Which side the text is on, if it's beside the card: -1 left, 1 right, 0 not beside it.
	const textSide = () => {
		const t = text?.getBoundingClientRect(), r = badge.getBoundingClientRect();
		return !t ? 0 : t.right < r.left ? -1 : t.left > r.right ? 1 : 0;
	};

	// The widest swing that keeps the card clear of the text. On the side without text it may
	// swing a quarter of its width past the screen edge, like a real badge (the section clips it).
	const measure = () => {
		const p = pivot(), w = card.offsetWidth, top = card.offsetTop, h = card.offsetHeight, pad = 14;
		const t = text?.getBoundingClientRect(), side = textSide();
		const past = w * 0.25;
		const minX = (side === -1 ? t!.right + pad : -past) - p.x;
		const maxX = (side === 1 ? t!.left - pad : innerWidth + past) - p.x;
		// The card's corners, with the strap at ang and the card tilted up to TILT more either way around the clip.
		const fits = (ang: number) =>
			[-TILT, 0, TILT].every((tilt) =>
				[[-w / 2, 0], [w / 2, 0], [-w / 2, h], [w / 2, h]].every(([cx, cy]) => {
					const turn = ang + tilt;
					const x = -top * Math.sin(ang) + cx * Math.cos(turn) - cy * Math.sin(turn);
					return x >= minX && x <= maxX;
				})
			);
		const widest = (dir: number) => {
			let ang = 0;
			while (ang < 0.35 && fits(dir * (ang + 0.005))) ang += 0.005;
			return ang;
		};
		left = widest(1);
		right = widest(-1);
	};
	const clamp = (v: number) => Math.min(left, Math.max(-right, v));

	const draw = () => {
		const up = Math.min(y, 0), down = Math.max(y, 0);
		// Pulled up, the part above the top edge is cut off, so the strap always runs up to the edge.
		arm.style.translate = up ? `0 ${up.toFixed(1)}px` : '';
		// Pulled down past where it hangs, the strap stretches instead of leaving a gap at the top.
		strap.style.scale = down > 0.05 ? `1 ${((strap.offsetHeight + down) / strap.offsetHeight).toFixed(4)}` : '';
		card.style.translate = down > 0.05 ? `0 ${down.toFixed(1)}px` : '';
		arm.style.rotate = `${a.toFixed(4)}rad`;
		card.style.rotate = `${(b - a).toFixed(4)}rad`;
	};

	const step = (now: number) => {
		const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
		last = now;
		for (let i = 0; i < 4; i++) {
			const h = dt / 4;
			if (!drag) {
				// Pendulum: pulled back to hanging straight, slowly calming down.
				va += (-30 * Math.sin(a) - 2.6 * va) * h;
				a += va * h;
				if (a > left) { a = left; va = -Math.abs(va) * 0.3; }
				if (a < -right) { a = -right; va = Math.abs(va) * 0.3; }
			}
			// The card catches up with the strap, a little late.
			vb += (140 * (a - b) - 9 * vb) * h;
			b += vb * h;
			if (b - a > TILT) { b = a + TILT; vb = va; }
			if (a - b > TILT) { b = a - TILT; vb = va; }
			if (gravity) {
				// Coming down quickly, until the strap goes tight.
				vy += gravity * h;
				y += vy * h;
				if (y >= 0) { y = 0; vy = 200; gravity = 0; }
			} else {
				// A springy strap: it stretches a little and bounces softly back.
				vy += (-150 * y - 8 * vy) * h;
				y += vy * h;
			}
		}
		draw();
		const still = !drag && !gravity && Math.abs(a) + Math.abs(va) + Math.abs(b) + Math.abs(vb) < 0.0005 && Math.abs(y) + Math.abs(vy) < 0.1;
		if (still) {
			a = va = b = vb = y = vy = 0;
			draw();
			frame = 0;
		} else frame = requestAnimationFrame(step);
	};
	const run = () => {
		if (!frame) {
			last = performance.now();
			frame = requestAnimationFrame(step);
		}
	};
	const stop = () => {
		cancelAnimationFrame(frame);
		frame = 0;
	};

	// Out of sight above the top edge, hanging straight.
	const hide = () => {
		stop();
		drag = null;
		badge.classList.remove('is-dragging');
		a = va = b = vb = vy = gravity = 0;
		y = -(badge.offsetHeight + 40);
		draw();
		shown = false;
	};
	const drop = () => {
		shown = true;
		measure();
		const fall = badge.offsetHeight + 40;
		y = -fall;
		vy = 0;
		gravity = (2 * fall) / DROP_TIME ** 2; // gently picks up speed on the way down
		a = b = clamp(textSide() === 1 ? 0.12 : -0.12); // comes down swung out a little, away from the text
		va = vb = 0;
		draw();
		run();
	};

	// When to drop, and when to reset.
	const top = () => header?.getBoundingClientRect().bottom ?? 0; // the top of the screen, under the menu
	let pending = 0;
	const check = () => {
		pending = 0;
		const s = section.getBoundingClientRect(), t = top();
		if (shown) {
			// The section is completely off the screen (and the keyboard isn't on one of its links).
			if ((s.bottom <= t || s.top >= innerHeight) && !badge.contains(document.activeElement)) hide();
		} else {
			// Enough of the badge's place is on the screen to watch it come down.
			const r = badge.getBoundingClientRect();
			const seen = Math.min(r.bottom, innerHeight) - Math.max(r.top, t);
			if (seen > Math.min(r.height * 0.3, 220)) drop();
		}
	};
	const soon = () => {
		if (!pending) pending = requestAnimationFrame(check);
	};

	// The script is running, so the no-script fallback (shown after 2 seconds) isn't needed.
	badge.removeAttribute('data-wait');
	badge.classList.add('is-dropping');
	hide();
	check();
	addEventListener('scroll', soon, { passive: true });
	addEventListener('resize', () => {
		if (shown) {
			measure();
			a = clamp(a);
			b = Math.min(a + TILT, Math.max(a - TILT, b));
			draw();
		} else hide();
		soon();
	});

	// Reached with the Tab key while it's out of sight: it's simply there, so the link can be seen.
	badge.addEventListener('focusin', (e) => {
		if (shown) return;
		shown = true;
		measure();
		a = va = b = vb = y = vy = gravity = 0;
		draw();
		// After the browser's own scroll to it has started, bring it to the middle of the screen.
		requestAnimationFrame(() => (e.target as HTMLElement).scrollIntoView({ block: 'center' }));
	});

	card.addEventListener('pointerdown', (e) => {
		// Links and buttons on the card stay clickable. While it's coming down, it can't be caught.
		if (e.button > 0 || (e.target as Element).closest('a, button') || gravity || !shown) return;
		if (e.pointerType === 'mouse') e.preventDefault();
		card.setPointerCapture(e.pointerId);
		measure();
		const p = pivot();
		drag = { id: e.pointerId, offset: -Math.atan2(e.clientX - p.x, e.clientY - p.y) - a, samples: [{ t: e.timeStamp, a }], x0: e.clientX, y0: e.clientY };
		badge.classList.add('is-dragging');
		run();
	});
	card.addEventListener('pointermove', (e) => {
		if (!drag || e.pointerId !== drag.id) return;
		const p = pivot();
		a = clamp(-Math.atan2(e.clientX - p.x, e.clientY - p.y) - drag.offset);
		drag.samples.push({ t: e.timeStamp, a });
		if (drag.samples.length > 6) drag.samples.shift();
	});
	// A bounce: hops up, squashes and stretches like rubber, and swings a little.
	const face = card.querySelector<HTMLElement>('[data-face]');
	const bounce = () => {
		measure();
		vy -= 330;
		kick = -kick;
		va += kick * 1.1;
		face?.animate(
			[
				{ scale: '1' },
				{ scale: '1.05 0.94', offset: 0.14 },
				{ scale: '0.97 1.04', offset: 0.42 },
				{ scale: '1.01 0.99', offset: 0.7 },
				{ scale: '1' },
			],
			{ duration: 650, easing: 'ease-out' }
		);
		run();
	};

	const letGo = (e: PointerEvent) => {
		if (!drag || e.pointerId !== drag.id) return;
		// Barely moved: that was a click or a tap, so bounce.
		if (e.type === 'pointerup' && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6) {
			drag = null;
			badge.classList.remove('is-dragging');
			bounce();
			return;
		}
		// Keep the speed it was moving at, so a flick swings further.
		const s = drag.samples, first = s.find((x) => x.t > e.timeStamp - 90) ?? s[0], end = s[s.length - 1];
		const seconds = (end.t - first.t) / 1000;
		va = seconds > 0.005 ? Math.max(-6, Math.min(6, (end.a - first.a) / seconds)) : 0;
		drag = null;
		badge.classList.remove('is-dragging');
		run();
	};
	card.addEventListener('pointerup', letGo);
	card.addEventListener('pointercancel', letGo);
	card.addEventListener('lostpointercapture', letGo);
}
