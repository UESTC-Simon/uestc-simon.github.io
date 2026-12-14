"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import "./systems-field.css";

type Language = "en" | "zh";
type Camera = { x: number; y: number; turn: number };

const TOPICS = [
  {
    id: "training", point: { x: 340, y: 140 }, scale: 1, index: "01",
    title: { en: "Post-training", zh: "后训练" },
    description: {
      en: "How do synthetic examples and reinforcement learning change a model’s decisions in clinical scenarios?",
      zh: "在临床场景中，合成样本与强化学习会怎样影响模型的决策？",
    },
    icon: "M-28 15V-15M-28 15H30M-20 6L-9-5L2 1L22-17M12-17H22V-7",
  },
  {
    id: "agents", point: { x: 136, y: 268 }, scale: 0.8, index: "02",
    title: { en: "Medical AI", zh: "医疗智能体" },
    description: {
      en: "How can an agent bring documents and policy information together for an insurance reviewer?",
      zh: "智能体如何把申请材料和政策信息放在一起，方便医保审核人员核对？",
    },
    icon: "M-8-23H8V-8H23V8H8V23H-8V8H-23V-8H-8Z",
  },
  {
    id: "tools", point: { x: 544, y: 268 }, scale: 0.8, index: "03",
    title: { en: "Dev tools", zh: "开发者工具" },
    description: {
      en: "What do developers need to coordinate multiple agents and switch between model providers?",
      zh: "开发者在协调多个智能体、切换模型服务商时，需要哪些工具？",
    },
    icon: "M-15-14L-32 0L-15 14M15-14L32 0L15 14M7-20L-7 20",
  },
] as const;

type TopicId = (typeof TOPICS)[number]["id"];
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const TRACKS = [
  "M136 268L340 140L544 268",
  "M136 268L218 320H462L544 268",
  "M136 268V177L292 79H388L544 177V268",
];

function SystemDiagram({ selected, pulseEpoch }: { selected: TopicId; pulseEpoch: number }) {
  return (
    <>
      <g className="systems-field__grid">
        {Array.from({ length: 15 }, (_, i) => (
          <path key={i} d={`M${26 + i * 20} ${230 - i * 12.5}l320 200 M${654 - i * 20} ${230 - i * 12.5}l-320 200`} />
        ))}
      </g>
      <g className="systems-field__traces">
        {TRACKS.map((d) => <path key={d} d={d} />)}
        {[-1, 1].map((side) => (
          <g key={side} transform={`translate(340 0) scale(${side} 1)`}>
            {[-1, 1].map((delta) => (
              <path key={delta} transform={`translate(0 ${delta * 13})`} d="M0 140L204 268" />
            ))}
            <path d="M204 268L264 230V190L140 112M204 268L136 311H64L26 287" />
            <circle cx="140" cy="112" r="4" />
            <circle cx="26" cy="287" r="4" />
            <circle cx="108" cy="208" r="4" />
          </g>
        ))}
      </g>
      <g key={pulseEpoch} className="systems-field__signals" strokeLinecap="round">{TRACKS.map((d, index) => <g key={index} style={{ "--systems-delay": `${index * -2.15}s` } as CSSProperties}><path className="systems-field__signal-trail" d={d} pathLength="100" /><path className="systems-field__signal-head" d={d} pathLength="100" /></g>)}</g>
      {TOPICS.map(({ id, point, scale, icon }) => (
        <g key={id} data-topic={id}
          transform={`translate(${point.x} ${point.y}) scale(${scale})`}
          className={`systems-field__module${selected === id ? " is-selected" : ""}`}
          stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
        >
          {[2, 1, 0].map((layer) => (
            <g key={layer} transform={`translate(0 ${layer * 18 - 24})`}>
              <path d="M-83 0L0-52L83 0V10L0 62L-83 10Z" fill="var(--paper)" />
              <path d="M-83 0L0 52L83 0V10L0 62L-83 10Z" fill="currentColor" fillOpacity=".18" />
              <path d="M0 52V62M8 47V57M16 42V52M24 37V47" />
              <path d="M-68 14l14 9" strokeWidth="3" />
            </g>
          ))}
          <path d="M-70-24L0-68L70-24L0 20Z" fill="currentColor" fillOpacity=".1" />
          <path d={icon} transform="translate(0 -24) scale(1 .85)" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
    </>
  );
}

function MotionIcon({ paused }: { paused: boolean }) {
  return <svg width="11" height="11" viewBox="0 0 16 16" aria-hidden="true">{paused ? <path d="m5 3 7 5-7 5Z" fill="currentColor" /> : <path d="M5 3v10M11 3v10" fill="none" stroke="currentColor" strokeWidth="2" />}</svg>;
}

export default function SystemsField({ lang }: { lang: Language }) {
  const svgId = `systems-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [selected, setSelected] = useState<TopicId>("training");
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [pulseEpoch, setPulseEpoch] = useState(0);
  const [selectionEpoch, setSelectionEpoch] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const cameraRef = useRef<Camera>({ x: 0, y: 0, turn: 0 });
  const dragRef = useRef<{ id: number; x: number; y: number; origin: Camera } | null>(null);
  const frameRef = useRef<number | null>(null);
  const pendingRef = useRef({ x: 0, y: 0, turn: 0, tiltX: 0, tiltY: 0 });
  const wantsMotion = !paused && !reducedMotion, active = wantsMotion && visible && tabVisible;
  const topic = TOPICS.find((item) => item.id === selected) ?? TOPICS[0];

  function paintCamera(x: number, y: number, turn: number, tiltX = 0, tiltY = 0) {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--systems-shift-x", `${x}px`);
    stage.style.setProperty("--systems-shift-y", `${y}px`);
    stage.style.setProperty("--systems-turn", `${turn}deg`);
    stage.style.setProperty("--systems-tilt-x", `${tiltX}deg`);
    stage.style.setProperty("--systems-tilt-y", `${tiltY}deg`);
  }
  function stopPointerMotion(resetCamera = false) {
    if (frameRef.current !== null) { cancelAnimationFrame(frameRef.current); frameRef.current = null; }
    const drag = dragRef.current;
    dragRef.current = null;
    const stage = stageRef.current;
    if (drag && stage?.hasPointerCapture(drag.id)) stage.releasePointerCapture(drag.id);
    if (stage) { stage.dataset.dragging = "false"; delete stage.dataset.near; }
    if (resetCamera) cameraRef.current = { x: 0, y: 0, turn: 0 };
    const camera = cameraRef.current;
    paintCamera(camera.x, camera.y, camera.turn);
  }
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    const updateVisibility = () => setTabVisible(document.visibilityState === "visible");
    updateMotion(); updateVisibility();
    media.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.08 }) : null;
    if (observer && stageRef.current) observer.observe(stageRef.current); else setVisible(true);
    return () => { media.removeEventListener("change", updateMotion); document.removeEventListener("visibilitychange", updateVisibility); observer?.disconnect(); if (frameRef.current !== null) cancelAnimationFrame(frameRef.current); };
  }, []);
  useEffect(() => {
    if (!active) stopPointerMotion(reducedMotion);
    // Visibility/preference changes must also release an in-progress gesture.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, reducedMotion]);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!active || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width, py = (event.clientY - rect.top) / rect.height;
    const nearby = TOPICS.reduce((best, item) => { const distance = Math.hypot(item.point.x - px * 680, item.point.y - py * 460); return distance < best.distance ? { id: item.id, distance } : best; }, { id: "" as string, distance: 118 });
    event.currentTarget.dataset.near = nearby.id;
    const drag = dragRef.current;
    if (drag) {
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      cameraRef.current = { x: clamp(drag.origin.x + dx * 0.12, -12, 12), y: clamp(drag.origin.y + dy * 0.12, -8, 8), turn: clamp(drag.origin.turn + dx * 0.018, -2, 2) };
      pendingRef.current = { ...cameraRef.current, tiltX: clamp(-dy * 0.025, -3, 3), tiltY: clamp(dx * 0.025, -3, 3) };
    } else {
      const camera = cameraRef.current;
      pendingRef.current = { x: camera.x + (px - 0.5) * 6, y: camera.y + (py - 0.5) * 4, turn: camera.turn, tiltX: (0.5 - py) * 1.8, tiltY: (px - 0.5) * 1.8 };
    }
    if (frameRef.current === null) frameRef.current = requestAnimationFrame(() => { frameRef.current = null; const view = pendingRef.current; paintCamera(view.x, view.y, view.turn, view.tiltX, view.tiltY); });
  }
  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!active || event.pointerType !== "mouse" || event.button !== 0 || (event.target as Element).closest("button")) return;
    dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, origin: { ...cameraRef.current } };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = "true";
    event.preventDefault();
  }
  function reset() { stopPointerMotion(true); setSelected("training"); setPaused(false); setPulseEpoch((value) => value + 1); setSelectionEpoch(0); }

  return (
    <figure className="systems-field" data-playing={active} data-motion={wantsMotion ? "on" : "off"} aria-label={lang === "zh" ? "交互式 AI 系统图" : "Interactive AI systems diagram"}>
      <div className="systems-field__header"><span className="systems-field__folio"><span aria-hidden="true">✳</span>{lang === "zh" ? "模型与工具" : "Models and tools"}</span><span className="systems-field__edition">PLATE 01 <span>/</span> AI SYSTEMS</span></div>
      <div className="systems-field__stage" ref={stageRef} onPointerMove={onPointerMove} onPointerDown={onPointerDown} onPointerUp={() => stopPointerMotion()} onPointerCancel={() => stopPointerMotion()} onLostPointerCapture={() => stopPointerMotion()} onPointerLeave={() => { if (!dragRef.current) stopPointerMotion(); }}>
        <div className="systems-field__drawing">
          <svg className="systems-field__svg" viewBox="0 0 680 460" fill="none" aria-hidden="true" focusable="false">
            <path className="systems-field__plate-guides" d="M25 49V28h21M634 28h21v21M25 411v21h21M655 411v21h-21M48 401h61M48 397v8M109 397v8" />
            <SystemDiagram selected={selected} pulseEpoch={pulseEpoch} />
            {selectionEpoch > 0 && active ? <g transform={`translate(${topic.point.x} ${topic.point.y})`}><circle key={selectionEpoch} className="systems-field__selection-flash" r={topic.scale * 45} strokeWidth="1.2" /></g> : null}
          </svg>
          {TOPICS.map((item, index) => <button key={item.id} type="button" className={`systems-field__node${index === 0 ? " systems-field__node--primary" : ""}${selected === item.id ? " is-selected" : ""}`} style={{ left: `${item.point.x / 6.8}%`, top: `${item.point.y / 4.6}%` }} aria-label={lang === "zh" ? `探索${item.title.zh}` : `Explore ${item.title.en}`} aria-pressed={selected === item.id} aria-controls={`${svgId}-thought`} onClick={() => { setSelected(item.id); setSelectionEpoch((value) => value + 1); }} onFocus={() => { if (stageRef.current) stageRef.current.dataset.near = item.id; }} onBlur={() => { if (stageRef.current) delete stageRef.current.dataset.near; }}><span className="systems-field__node-ring" aria-hidden="true" /><span className="systems-field__node-label"><span>{item.index}</span>{item.title[lang]}<span className="systems-field__node-arrow" aria-hidden="true">↗</span></span></button>)}
        </div>
        <div className="systems-field__drag-hint" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 16 16" fill="none"><path d="M8 2v12M2 8h12M6 4l2-2 2 2M6 12l2 2 2-2M4 6 2 8l2 2M12 6l2 2-2 2" stroke="currentColor" strokeWidth="0.8" /></svg><span className="systems-field__desktop-hint">{lang === "zh" ? "拖动视图 · 点选节点" : "Drag to turn · select a node"}</span><span className="systems-field__touch-hint">{lang === "zh" ? "点选节点，查看详情" : "Tap a node to explore"}</span></div>
      </div>
      <figcaption className="systems-field__caption">
        <div className="systems-field__thought" id={`${svgId}-thought`} aria-live="polite" aria-atomic="true"><span className="systems-field__thought-index" aria-hidden="true">{topic.index}</span><div><span className="systems-field__thought-label">{lang === "zh" ? "我关注的问题" : "A question to explore"}</span><p>{topic.description[lang]}</p></div></div>
        <div className="systems-field__controls"><span className="systems-field__status"><span aria-hidden="true" />{reducedMotion ? (lang === "zh" ? "静态阅读模式" : "Reduced motion") : paused ? (lang === "zh" ? "动画已暂停" : "Animation paused") : (lang === "zh" ? "数据流动画" : "Data flow")}</span><div className="systems-field__control-buttons">
          <button type="button" className="systems-field__control" disabled={reducedMotion} onClick={() => { setPaused((value) => !value); stopPointerMotion(); }} aria-label={reducedMotion ? (lang === "zh" ? "已遵循系统设置，关闭动态效果" : "Animations are off to follow your reduced motion preference") : wantsMotion ? (lang === "zh" ? "暂停动画与拖动" : "Pause animation and dragging") : (lang === "zh" ? "播放动画并启用拖动" : "Play animation and enable dragging")}><MotionIcon paused={!wantsMotion} />{reducedMotion ? (lang === "zh" ? "静态" : "Static") : wantsMotion ? (lang === "zh" ? "暂停" : "Pause") : (lang === "zh" ? "播放" : "Play")}</button>
          <button type="button" className="systems-field__control" onClick={reset} aria-label={lang === "zh" ? "重置方向、选中节点与动画" : "Reset orientation, selected node, and animation"}><svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 6a5 5 0 1 1 .4 5M3 2v4h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>{lang === "zh" ? "重置" : "Reset"}</button>
        </div></div>
      </figcaption>
    </figure>
  );
}
