import { useCallback, useEffect, useRef, useState } from 'react';
import {
  DOBOK_SIZE_CHART,
  HOGU_SIZE_CHART,
  START_EQUIPMENT_INDEX,
  TAEKWONDO_EQUIPMENT,
} from '../data/taekwondoEquipmentData';
import { SpecHexIcon, TaekwondoGearArtwork } from './TaekwondoGearArtwork';

const SOFT_OUT = 'cubic-bezier(.22,1,.36,1)';
const OUT_MS = 380;
const IN_MS = 820;

const HexOutlineSvg = () => (
  <svg className="hx" viewBox="0 0 100 112" aria-hidden="true">
    <path
      className="hex-stroke"
      d="M50 5 L93 30 L93 82 L50 107 L7 82 L7 30 Z"
      fill="#fff"
      strokeWidth="8"
      strokeLinejoin="round"
    />
  </svg>
);

export function EquipmentShowcaseDashboard() {
  const stageRef = useRef<HTMLElement | null>(null);
  const giantRef = useRef<HTMLDivElement | null>(null);
  const shoeWrapRef = useRef<HTMLDivElement | null>(null);
  const shoeFloatRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const bagKeyRef = useRef<HTMLSpanElement | null>(null);
  const badgeRef = useRef<HTMLSpanElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const subRef = useRef<HTMLSpanElement | null>(null);
  const freeTxtRef = useRef<HTMLSpanElement | null>(null);
  const modelNumRef = useRef<HTMLSpanElement | null>(null);
  const modelNameRef = useRef<HTMLSpanElement | null>(null);
  const cwNameRef = useRef<HTMLSpanElement | null>(null);
  const discRef = useRef<HTMLSpanElement | null>(null);

  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIdx, setActiveIdx] = useState(START_EQUIPMENT_INDEX);
  const [bagCount, setBagCount] = useState(0);
  const [wishlistKeys, setWishlistKeys] = useState<string[]>([]);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const curRef = useRef(START_EQUIPMENT_INDEX);
  const targetRef = useRef(START_EQUIPMENT_INDEX);
  const busyRef = useRef(false);
  const queuedRef = useRef<number | null>(null);
  const giantTokRef = useRef(0);
  const charsRef = useRef<HTMLElement[]>([]);
  const refEmRef = useRef(0);
  const autoTimerRef = useRef<number | null>(null);
  const floatOnRef = useRef(false);
  const ft0Ref = useRef(0);
  const subTotalRef = useRef(132);
  const bagCountRef = useRef(0);
  const pointerDownRef = useRef<{ x: number; y: number } | null>(null);

  const reduceMotion = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  const getUnit = useCallback(() => {
    const el = stageRef.current;
    if (!el) return 1;
    const rect = el.getBoundingClientRect();
    const small = window.matchMedia('(max-width:820px), (max-aspect-ratio:1/1)').matches;
    if (small) {
      return Math.min(rect.width / 430, window.innerHeight / 860);
    }
    return Math.min(rect.width / 1440, rect.height / 900);
  }, []);

  const applyTheme = useCallback((idx: number, instant = false) => {
    const stage = stageRef.current;
    const item = TAEKWONDO_EQUIPMENT[idx];
    if (!stage || !item) return;
    if (instant) stage.classList.add('notr');
    const t = item.theme as unknown as Record<string, string>;
    for (const k in t) {
      stage.style.setProperty(`--${k}`, t[k]);
    }
    if (instant) {
      void stage.offsetWidth;
      stage.classList.remove('notr');
    }
  }, []);

  const wordsEm = (el: HTMLElement) => {
    const fs = parseFloat(getComputedStyle(el).fontSize) || 1;
    return el.offsetWidth / fs;
  };

  const measureRef = useCallback(() => {
    const giant = giantRef.current;
    if (!giant || !giant.parentNode) return;
    const k = giant.cloneNode(false) as HTMLDivElement;
    k.removeAttribute('id');
    k.style.cssText = 'visibility:hidden;--gk:1;position:absolute;';
    'Hong Hogu'.split(' ').forEach((w, wi) => {
      if (wi) {
        const sp = document.createElement('span');
        sp.className = 'sp';
        k.appendChild(sp);
      }
      const e = document.createElement('span');
      e.className = 'w';
      e.textContent = w;
      k.appendChild(e);
    });
    giant.parentNode.appendChild(k);
    refEmRef.current = wordsEm(k);
    k.remove();
  }, []);

  const fitGiant = useCallback(() => {
    const giant = giantRef.current;
    if (!giant || !refEmRef.current) return;
    giant.style.setProperty('--gk', '1');
    const currentEm = wordsEm(giant) || 1;
    giant.style.setProperty(
      '--gk',
      Math.min(1, refEmRef.current / currentEm).toFixed(4)
    );
  }, []);

  const buildGiant = useCallback(
    (name: string) => {
      const giant = giantRef.current;
      if (!giant) return;
      giant.textContent = '';
      giant.setAttribute('aria-label', name);
      name.split(' ').forEach((word, wi) => {
        if (wi) {
          const s = document.createElement('span');
          s.className = 'sp';
          giant.appendChild(s);
        }
        const w = document.createElement('span');
        w.className = 'w';
        [...word].forEach((ch) => {
          const c = document.createElement('span');
          c.className = 'ch';
          c.textContent = ch;
          w.appendChild(c);
        });
        giant.appendChild(w);
      });
      charsRef.current = Array.from(giant.querySelectorAll<HTMLElement>('.ch'));
      fitGiant();
    },
    [fitGiant]
  );

  const swapGiant = useCallback(
    (name: string) => {
      const tok = ++giantTokRef.current;
      const old = charsRef.current;
      const outStep = 16;
      const outDur = 320;
      old.forEach((c, k) => {
        const y = getComputedStyle(c).transform;
        c.getAnimations().forEach((a) => a.cancel());
        c.animate(
          [
            { transform: y === 'none' ? 'translateY(0)' : y },
            { transform: 'translateY(105%)' },
          ],
          {
            duration: outDur,
            delay: k * outStep,
            easing: 'cubic-bezier(.5,0,.75,0)',
            fill: 'forwards',
          }
        );
      });
      window.setTimeout(() => {
        if (tok !== giantTokRef.current) return;
        buildGiant(name);
        charsRef.current.forEach((c, k) =>
          c.animate(
            [{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }],
            {
              duration: 820,
              delay: k * 34,
              easing: 'cubic-bezier(.16,1,.3,1)',
              fill: 'backwards',
            }
          )
        );
      }, outDur + old.length * outStep);
    },
    [buildGiant]
  );

  const slideText = (el: HTMLElement | null, text: string) => {
    if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    const out = el.animate(
      [
        { transform: 'translateY(0)', opacity: 1 },
        { transform: 'translateY(-100%)', opacity: 0 },
      ],
      { duration: 260, easing: 'ease-in', fill: 'forwards' }
    );
    out.onfinish = () => {
      el.textContent = text;
      out.cancel();
      el.animate(
        [
          { transform: 'translateY(100%)', opacity: 0 },
          { transform: 'translateY(0)', opacity: 1 },
        ],
        { duration: 420, easing: SOFT_OUT }
      );
    };
  };

  const placeRail = useCallback((i: number, animate: boolean) => {
    const t = thumbRefs.current[i];
    const rail = railRef.current;
    const track = trackRef.current;
    if (!t || !rail || !track) return;
    const cs = getComputedStyle(rail);
    const view =
      rail.clientWidth -
      parseFloat(cs.paddingLeft) -
      parseFloat(cs.paddingRight);
    const max = Math.max(0, track.scrollWidth - view);
    const off = Math.min(
      max,
      Math.max(0, t.offsetLeft + t.offsetWidth / 2 - view / 2)
    );
    if (!animate) {
      track.style.transition = 'none';
      track.style.transform = `translateX(${-off}px)`;
      void track.offsetWidth;
      track.style.transition = '';
    } else {
      track.style.transform = `translateX(${-off}px)`;
    }
  }, []);

  const placePill = useCallback(
    (i: number, animate: boolean) => {
      const t = thumbRefs.current[i];
      const pill = pillRef.current;
      if (!t || !pill) return;
      placeRail(i, animate);
      const x = t.offsetLeft + t.offsetWidth / 2 - pill.offsetWidth / 2;
      if (animate && !reduceMotion.current) {
        pill.animate(
          [
            { transform: getComputedStyle(pill).transform },
            { transform: `translateX(${x}px)` },
          ],
          { duration: 750, easing: SOFT_OUT, fill: 'forwards' }
        );
      }
      pill.style.transform = `translateX(${x}px)`;
    },
    [placeRail]
  );

  const stopAuto = useCallback(() => {
    if (autoTimerRef.current !== null) {
      window.clearInterval(autoTimerRef.current);
      autoTimerRef.current = null;
    }
  }, []);

  const go = useCallback(
    (rawIdx: number) => {
      const len = TAEKWONDO_EQUIPMENT.length;
      const i = ((rawIdx % len) + len) % len;
      targetRef.current = i;
      if (i === curRef.current && !busyRef.current) return;
      if (i === curRef.current) {
        queuedRef.current = null;
        return;
      }
      if (busyRef.current) {
        queuedRef.current = i;
        return;
      }
      busyRef.current = true;
      const dir = i > curRef.current ? 1 : -1;
      const from = layerRefs.current[curRef.current];
      const to = layerRefs.current[i];
      curRef.current = i;

      setActiveIdx(i);
      placePill(i, true);
      applyTheme(i, false);

      const nextItem = TAEKWONDO_EQUIPMENT[i];
      if (reduceMotion.current) {
        if (from) from.style.opacity = '0';
        if (to) to.style.opacity = '1';
        if (modelNameRef.current) modelNameRef.current.textContent = nextItem.modelName;
        if (modelNumRef.current)
          modelNumRef.current.textContent = String(i + 1).padStart(2, '0');
        if (cwNameRef.current) cwNameRef.current.textContent = nextItem.name.toUpperCase();
        if (discRef.current) discRef.current.textContent = nextItem.discipline;
        buildGiant(nextItem.modelName);
        busyRef.current = false;
        return;
      }

      if (from) {
        const outAnim = from.animate(
          [
            { transform: 'translateX(0) rotate(0deg)', opacity: 1 },
            {
              transform: `translateX(${-dir * 34}%) rotate(${-dir * 7}deg)`,
              opacity: 0,
            },
          ],
          {
            duration: OUT_MS,
            easing: 'cubic-bezier(.45,0,.55,1)',
            fill: 'forwards',
          }
        );
        outAnim.onfinish = () => {
          from.style.opacity = '0';
          from.getAnimations().forEach((a) => a.cancel());
        };
      }

      if (to) {
        to.style.opacity = '0';
        const inAnim = to.animate(
          [
            {
              transform: `translateX(${dir * 34}%) rotate(${dir * 7}deg)`,
              opacity: 0,
            },
            { transform: 'translateX(0) rotate(0deg)', opacity: 1 },
          ],
          { duration: IN_MS, delay: OUT_MS, easing: SOFT_OUT, fill: 'both' }
        );
        inAnim.onfinish = () => {
          to.style.opacity = '1';
          inAnim.cancel();
          busyRef.current = false;
          if (queuedRef.current !== null) {
            const q = queuedRef.current;
            queuedRef.current = null;
            go(q);
          }
        };
      } else {
        busyRef.current = false;
      }

      swapGiant(nextItem.modelName);
      slideText(cwNameRef.current, nextItem.name.toUpperCase());
      slideText(modelNameRef.current, nextItem.modelName);
      slideText(modelNumRef.current, String(i + 1).padStart(2, '0'));
      slideText(discRef.current, nextItem.discipline);

      shadowRef.current?.animate(
        [{ opacity: 1 }, { opacity: 0.35, offset: 0.45 }, { opacity: 1 }],
        { duration: 1100, easing: 'ease-in-out' }
      );
    },
    [applyTheme, buildGiant, placePill, swapGiant]
  );

  const nudge = useCallback(
    (delta: number) => {
      const n = Math.min(
        TAEKWONDO_EQUIPMENT.length - 1,
        Math.max(0, targetRef.current + delta)
      );
      if (n !== targetRef.current) go(n);
    },
    [go]
  );

  const startAuto = useCallback(() => {
    if (reduceMotion.current || autoTimerRef.current !== null) return;
    autoTimerRef.current = window.setInterval(() => {
      if (!document.hidden) go(targetRef.current + 1);
    }, 4200);
  }, [go]);

  const landed = useCallback(() => {
    bagCountRef.current += 1;
    setBagCount(bagCountRef.current);

    const badge = badgeRef.current;
    if (badge) {
      badge.textContent = String(bagCountRef.current);
      badge.animate(
        [
          { transform: 'scale(0)' },
          { transform: 'scale(1.35)' },
          { transform: 'scale(1)' },
        ],
        { duration: 480, easing: SOFT_OUT, fill: 'forwards' }
      );
    }

    bagKeyRef.current?.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(1.28,.8)' },
        { transform: 'scale(.9,1.1)' },
        { transform: 'scale(1)' },
      ],
      { duration: 520, easing: 'ease-out' }
    );

    const before = subTotalRef.current;
    const itemPrice = TAEKWONDO_EQUIPMENT[curRef.current].priceUsd;
    subTotalRef.current = Math.min(150, subTotalRef.current + itemPrice);
    const nextTotal = subTotalRef.current;

    if (fillRef.current) {
      fillRef.current.style.setProperty(
        '--p',
        nextTotal >= 150 ? '100%' : `${40 + (60 * nextTotal) / 150}%`
      );
    }

    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / 900);
      if (subRef.current) {
        subRef.current.textContent =
          '$' + Math.round(before + (nextTotal - before) * (1 - Math.pow(1 - t, 3)));
      }
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    if (nextTotal >= 150 && freeTxtRef.current) {
      freeTxtRef.current.textContent = 'you ship free';
    }
  }, []);

  const addToBag = useCallback(() => {
    stopAuto();
    const shoeWrap = shoeWrapRef.current;
    const bagKey = bagKeyRef.current;
    const activeLayer = layerRefs.current[curRef.current];
    if (!shoeWrap || !bagKey || !activeLayer) {
      landed();
      return;
    }

    if (reduceMotion.current) {
      landed();
      return;
    }

    const src = shoeWrap.getBoundingClientRect();
    const key = bagKey.getBoundingClientRect();
    const svgClone = activeLayer.firstElementChild?.cloneNode(true) as
      | SVGElement
      | undefined;

    if (!svgClone) {
      landed();
      return;
    }

    const fl = document.createElement('div');
    fl.className = 'tkd-gear-stage-flyer';
    fl.style.width = `${src.width}px`;
    fl.style.height = `${src.height}px`;
    fl.appendChild(svgClone);
    document.body.appendChild(fl);

    const x0 = src.left;
    const y0 = src.top;
    const x1 = key.left + key.width / 2 - src.width / 2;
    const y1 = key.top + key.height / 2 - src.height / 2;
    const cx = (x0 + x1) / 2 + (x1 - x0) * 0.1;
    const cy = Math.min(y0, y1) - 160;
    const kf: Keyframe[] = [];
    for (let k = 0; k <= 16; k++) {
      const t = k / 16;
      const mt = 1 - t;
      const x = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
      const y = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;
      kf.push({
        transform: `translate(${x}px,${y}px) scale(${1 - 0.9 * t}) rotate(${
          -18 * t
        }deg)`,
        opacity: t > 0.92 ? 0 : 1,
      });
    }

    const anim = fl.animate(kf, {
      duration: 950,
      easing: 'cubic-bezier(.45,0,.35,1)',
      fill: 'forwards',
    });
    anim.onfinish = () => {
      fl.remove();
      landed();
    };
  }, [landed, stopAuto]);

  const toggleWishlist = useCallback(() => {
    stopAuto();
    const key = TAEKWONDO_EQUIPMENT[curRef.current].key;
    setWishlistKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  }, [stopAuto]);

  // Intro WAAPI orchestration & parallax + float rAF loop
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const initial = TAEKWONDO_EQUIPMENT[START_EQUIPMENT_INDEX];
    applyTheme(START_EQUIPMENT_INDEX, true);
    buildGiant(initial.modelName);
    measureRef();
    fitGiant();
    placePill(START_EQUIPMENT_INDEX, false);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measureRef();
        fitGiant();
        placePill(curRef.current, false);
      });
    }

    const runIntro = () => {
      if (reduceMotion.current) {
        stage.classList.remove('pre');
        floatOnRef.current = false;
        return;
      }

      const anims: Animation[] = [];
      const u = getUnit();
      const fade = (el: Element | null, delay: number, dy = 14, dur = 800) => {
        if (!el) return;
        anims.push(
          el.animate(
            [
              { opacity: 0, transform: `translateY(${dy * u}px)` },
              { opacity: 1, transform: 'none' },
            ],
            { duration: dur, delay, easing: SOFT_OUT, fill: 'backwards' }
          )
        );
      };

      charsRef.current.forEach((c, k) =>
        anims.push(
          c.animate(
            [{ transform: 'translateY(105%)' }, { transform: 'translateY(0)' }],
            {
              duration: 1000,
              delay: 120 + k * 45,
              easing: 'cubic-bezier(.16,1,.3,1)',
              fill: 'backwards',
            }
          )
        )
      );

      if (shoeWrapRef.current) {
        anims.push(
          shoeWrapRef.current.animate(
            [
              {
                opacity: 0,
                transform:
                  'translate(-50%,-50%) translateY(-14%) scale(.94) rotate(-4deg)',
              },
              { opacity: 1, offset: 0.35 },
              {
                opacity: 1,
                transform:
                  'translate(-50%,-50%) translateY(1.2%) scale(1.005) rotate(.4deg)',
                offset: 0.72,
              },
              { opacity: 1, transform: 'translate(-50%,-50%)' },
            ],
            {
              duration: 1500,
              delay: 380,
              easing: 'cubic-bezier(.33,1,.68,1)',
              fill: 'backwards',
            }
          )
        );
      }

      if (shadowRef.current) {
        anims.push(
          shadowRef.current.animate(
            [
              { opacity: 0, transform: 'translate(-50%,-50%) scale(.5,.6)' },
              { opacity: 1, transform: 'translate(-50%,-50%)' },
            ],
            { duration: 1300, delay: 520, easing: SOFT_OUT, fill: 'backwards' }
          )
        );
      }

      fade(stage.querySelector('.acct'), 650);
      fade(stage.querySelector('.cat'), 720);
      stage.querySelectorAll('.row').forEach((r, k) => fade(r, 800 + k * 90, 12));
      fade(stage.querySelector('.desc'), 1000);
      fade(stage.querySelector('.ship'), 1080);
      stage.querySelectorAll('.act').forEach((r, k) => fade(r, 1120 + k * 70, 10));

      const small = window.matchMedia('(max-width:820px), (max-aspect-ratio:1/1)').matches;
      const onY = small ? -17 : -31;
      const thumbsAndArrows = [
        prevRef.current,
        ...thumbRefs.current,
        nextRef.current,
      ].filter((t): t is HTMLButtonElement => t !== null);

      thumbsAndArrows.forEach((t, k) => {
        const isOn = t.classList.contains('on');
        const yPrefix = isOn ? `translateY(${onY * u}px) ` : '';
        anims.push(
          t.animate(
            [
              { opacity: 0, transform: `${yPrefix}scale(.55)` },
              { opacity: 1, transform: `${yPrefix}scale(1)` },
            ],
            {
              duration: 700,
              delay: 760 + k * 55,
              easing: 'cubic-bezier(.34,1.56,.64,1)',
              fill: 'backwards',
            }
          )
        );
      });

      if (pillRef.current) {
        anims.push(
          pillRef.current.animate(
            [
              { opacity: 0, clipPath: 'inset(60% 0 0 0 round 999px)' },
              { opacity: 1, clipPath: 'inset(0 0 0 0 round 999px)' },
            ],
            { duration: 700, delay: 980, easing: SOFT_OUT, fill: 'backwards' }
          )
        );
      }

      stage.classList.remove('pre');
      Promise.all(anims.map((a) => a.finished.catch(() => {}))).then(() => {
        floatOnRef.current = true;
        ft0Ref.current = performance.now();
        startAuto();
      });
    };

    const rafStart = requestAnimationFrame(runIntro);

    // Parallax + Sinusoidal Hover Loop
    const pxEls = Array.from(stage.querySelectorAll<HTMLElement>('.px')).map(
      (el) => ({
        el,
        d: Number(el.dataset.d) || 6,
      })
    );
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;

    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;

    const onPointerMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
      ty = ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1;
    };
    const onPointerLeave = () => {
      tx = 0;
      ty = 0;
    };

    if (finePointer && !reduceMotion.current) {
      stage.addEventListener('pointermove', onPointerMove);
      stage.addEventListener('mouseleave', onPointerLeave);
    }

    let rafLoopId = 0;
    const loop = (now: number) => {
      mx += (tx - mx) * 0.07;
      my += (ty - my) * 0.07;
      const u = getUnit();
      const small = window.matchMedia(
        '(max-width:820px), (max-aspect-ratio:1/1)'
      ).matches;
      if (!small) {
        pxEls.forEach(({ el, d }) => {
          el.style.translate = `${(-mx * d * u).toFixed(2)}px ${(
            -my *
            d *
            0.6 *
            u
          ).toFixed(2)}px`;
        });
      } else {
        pxEls.forEach(({ el }) => {
          el.style.translate = '';
        });
      }

      const t = floatOnRef.current ? (now - ft0Ref.current) / 1000 : 0;
      const bob =
        floatOnRef.current && !reduceMotion.current
          ? Math.sin((t * Math.PI * 2) / 4.2)
          : 0;
      if (shoeFloatRef.current) {
        shoeFloatRef.current.style.transform = `translate3d(${(
          mx *
          8 *
          u
        ).toFixed(2)}px, ${(bob * -7 * u).toFixed(2)}px, 0) rotateY(${(
          mx * 9
        ).toFixed(2)}deg) rotateX(${(-my * 5).toFixed(2)}deg)`;
      }
      if (shadowRef.current) {
        shadowRef.current.style.scale = `${(1 + bob * 0.05).toFixed(3)} 1`;
      }
      rafLoopId = requestAnimationFrame(loop);
    };
    rafLoopId = requestAnimationFrame(loop);

    const onResize = () => {
      fitGiant();
      placePill(curRef.current, false);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafStart);
      cancelAnimationFrame(rafLoopId);
      stopAuto();
      window.removeEventListener('resize', onResize);
      if (finePointer) {
        stage.removeEventListener('pointermove', onPointerMove);
        stage.removeEventListener('mouseleave', onPointerLeave);
      }
    };
  }, [applyTheme, buildGiant, fitGiant, getUnit, measureRef, placePill, stopAuto]);

  // Keyboard shortcuts (ignored when typing inside dashboard forms below)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        stopAuto();
        nudge(1);
      } else if (e.key === 'ArrowLeft') {
        stopAuto();
        nudge(-1);
      } else if (e.key.toLowerCase() === 'b') {
        addToBag();
      } else if (e.key.toLowerCase() === 'x') {
        setSizeGuideOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'y') {
        toggleWishlist();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [addToBag, nudge, stopAuto, toggleWishlist]);

  const currentItem = TAEKWONDO_EQUIPMENT[activeIdx];
  const isWishlisted = wishlistKeys.includes(currentItem.key);

  return (
    <section
      id="equipment-showcase"
      ref={stageRef}
      className="tkd-gear-stage pre"
      aria-label="PTF Official Taekwondo Equipment Showcase"
      onPointerDown={(e) => {
        if (e.pointerType !== 'mouse') {
          pointerDownRef.current = { x: e.clientX, y: e.clientY };
        }
      }}
      onPointerUp={(e) => {
        if (!pointerDownRef.current) return;
        const dx = e.clientX - pointerDownRef.current.x;
        const dy = e.clientY - pointerDownRef.current.y;
        pointerDownRef.current = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          stopAuto();
          nudge(dx < 0 ? 1 : -1);
        }
      }}
    >
      {/* Top-Left Athlete Member Points */}
      <div className="acct tl px" data-d="8">
        <span className="hex">
          <HexOutlineSvg />
          <span className="av">
            <TaekwondoGearArtwork item={currentItem} className="w-full h-full" />
          </span>
        </span>
        <div>
          <div className="lbl">Member points</div>
          <div className="num">{(2230 + bagCount * currentItem.pointsReward).toLocaleString()}</div>
        </div>
        <span className="gold">GOLD</span>
      </div>

      {/* Top-Right Equipment Specs */}
      <div className="prod tr px" data-d="8">
        <div className="cat">{currentItem.category}</div>
        <div className="plist">
          <div className="row head">
            <span className="hex">
              <HexOutlineSvg />
              <b className="sw">
                <span ref={modelNumRef}>
                  {String(START_EQUIPMENT_INDEX + 1).padStart(2, '0')}
                </span>
              </b>
            </span>
            <div>
              <div className="t">
                <span className="sw">
                  <span ref={modelNameRef}>
                    {TAEKWONDO_EQUIPMENT[START_EQUIPMENT_INDEX].modelName}
                  </span>
                </span>
              </div>
              <div className="s">
                <span className="sw">
                  <span ref={discRef}>
                    {TAEKWONDO_EQUIPMENT[START_EQUIPMENT_INDEX].discipline}
                  </span>
                </span>{' '}
                ·{' '}
                <span className="sw">
                  <span ref={cwNameRef}>
                    {TAEKWONDO_EQUIPMENT[START_EQUIPMENT_INDEX].name.toUpperCase()}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {currentItem.specs.map((spec) => (
            <div key={spec.subtitle + spec.title} className="row f">
              <span className="hex">
                <HexOutlineSvg />
                <SpecHexIcon kind={spec.icon} />
              </span>
              <div>
                <div className="t">{spec.title}</div>
                <div className="s">{spec.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Centerpiece */}
      <div className="hero">
        <div className="giant c px" ref={giantRef} data-d="14" />
        <div className="shadow c" ref={shadowRef} />
        <div className="shoeWrap c" ref={shoeWrapRef}>
          <div className="shoeFloat" ref={shoeFloatRef}>
            {TAEKWONDO_EQUIPMENT.map((item, i) => (
              <div
                key={item.key}
                ref={(el) => {
                  layerRefs.current[i] = el;
                }}
                className="shoe"
                style={{ opacity: i === START_EQUIPMENT_INDEX ? 1 : 0 }}
              >
                <TaekwondoGearArtwork item={item} className="w-[92%] h-[92%]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Colourway & Equipment Selector Rail */}
      <div className="sel c px" data-d="5" role="group" aria-label="Taekwondo Equipment Selector">
        <button
          type="button"
          className="arrow"
          ref={prevRef}
          aria-label="Previous equipment"
          onClick={() => {
            stopAuto();
            nudge(-1);
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>

        <div className="rail" ref={railRef}>
          <div className="track" ref={trackRef}>
            <div className="pill" ref={pillRef}>
              <span className="glyph">
                <i />
              </span>
              <span className="lab">Select</span>
            </div>

            {TAEKWONDO_EQUIPMENT.map((item, i) => (
              <button
                key={item.key}
                type="button"
                ref={(el) => {
                  thumbRefs.current[i] = el;
                }}
                className={`th${activeIdx === i ? ' on' : ''}`}
                aria-label={`${item.modelName} ${item.name}`}
                aria-pressed={activeIdx === i}
                onClick={() => {
                  stopAuto();
                  go(i);
                }}
              >
                <span className="disc">
                  <span className="mini">
                    <TaekwondoGearArtwork item={item} className="w-full h-full" />
                  </span>
                </span>
                {item.isNew && <span className="dot" />}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="arrow"
          ref={nextRef}
          aria-label="Next equipment"
          onClick={() => {
            stopAuto();
            nudge(1);
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Bottom Left Description */}
      <p className="desc bl px" data-d="6">
        {currentItem.descriptionLine1}
        <br />
        {currentItem.descriptionLine2}
      </p>

      {/* Bottom Center Free-Shipping Progress Bar */}
      <div className="ship bc px" data-d="6">
        <span className="hex cube">
          <svg className="hx" viewBox="0 0 100 112" style={{ filter: 'none' }} aria-hidden="true">
            <path d="M50 5 L93 30 L93 82 L50 107 L7 82 L7 30 Z" fill="#fff" stroke="#fff" strokeWidth="8" strokeLinejoin="round" />
          </svg>
          <svg viewBox="0 0 24 24" style={{ width: '56%', height: '56%' }} aria-hidden="true">
            <path className="cube-body" d="M12 2.5l8.5 4.7v9.6L12 21.5l-8.5-4.7V7.2z" />
            <path className="cube-edge" d="M3.8 7.4L12 12l8.2-4.6M12 12v9.2" strokeWidth="1.3" fill="none" />
            <path d="M8 5.2l8.3 4.6" stroke="#fff" strokeWidth="1.2" />
          </svg>
        </span>
        <div className="bar">
          <div className="fill" ref={fillRef} />
          <span className="amt">
            <span ref={subRef}>$132</span> / <em>$150</em>
          </span>
        </div>
        <span className="free">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2 6h11v9H2zM13 9h4l3 3v3h-7" />
            <circle cx="6" cy="17" r="1.8" fill="#fff" />
            <circle cx="16.5" cy="17" r="1.8" fill="#fff" />
          </svg>
          <span ref={freeTxtRef}>free shipping</span>
        </span>
      </div>

      {/* Bottom Actions */}
      <div className="acts">
        <button
          type="button"
          className="act a-size bl px"
          data-d="6"
          onClick={() => {
            stopAuto();
            setSizeGuideOpen((prev) => !prev);
          }}
        >
          <span className="key">X</span>Size guide
        </button>

        <button
          type="button"
          className="act a-wish bc px"
          data-d="6"
          onClick={toggleWishlist}
        >
          <span className="key">
            Y
            {wishlistKeys.length > 0 && (
              <span className="badge" style={{ transform: 'scale(1)' }}>
                {wishlistKeys.length}
              </span>
            )}
          </span>
          {isWishlisted ? 'Saved' : 'Wishlist'}
        </button>

        <button
          type="button"
          className="act a-bag br px"
          data-d="6"
          onClick={addToBag}
        >
          <span className="key" ref={bagKeyRef}>
            B
            <span className="badge" ref={badgeRef}>
              {bagCount > 0 ? bagCount : 1}
            </span>
          </span>
          Add to bag&nbsp;&nbsp;${currentItem.priceUsd}
        </button>
      </div>

      {/* WT Sizing Chart Drawer (when X · Size guide is clicked) */}
      {sizeGuideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="WT Dobok and Hogu Size Guide"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 text-light-on-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-3 mb-4">
              <div>
                <div className="font-mono text-mono-sm text-light-primary uppercase">
                  WT / KUKKIWON COMPETITION SIZING
                </div>
                <h3 className="font-headline text-headline-sm">
                  {currentItem.modelName} ({currentItem.name}) Fit & Weight Matrix
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="rounded border border-light-outline-variant px-3 py-1 font-label text-label-md hover:bg-light-surface-container"
              >
                Close (X)
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-4">
                <div className="font-label text-label-md uppercase text-light-secondary mb-2">
                  Dobok Sizing (Height cm)
                </div>
                <div className="space-y-1.5 text-body-sm">
                  {DOBOK_SIZE_CHART.map((row) => (
                    <div key={row.size} className="flex justify-between border-b border-light-outline-variant/50 pb-1">
                      <span className="font-mono font-semibold">{row.size}</span>
                      <span className="text-light-on-surface-variant">{row.heightRange}</span>
                      <span className="text-light-primary font-medium">{row.division}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-4">
                <div className="font-label text-label-md uppercase text-light-tertiary mb-2">
                  WT Hogu & Protection Fit (Weight kg)
                </div>
                <div className="space-y-1.5 text-body-sm">
                  {HOGU_SIZE_CHART.map((row) => (
                    <div key={row.size} className="flex justify-between border-b border-light-outline-variant/50 pb-1">
                      <span className="font-mono font-semibold">{row.size}</span>
                      <span className="text-light-on-surface-variant">{row.weightKg}</span>
                      <span className="text-light-tertiary font-medium">{row.division}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
