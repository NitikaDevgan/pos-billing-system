import { storeInfo } from '../../config/store';

/** The sleeping panda from the printed Sukoon menu, as a small line drawing. Decorative only. */
export function SleepingPanda({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 76" aria-hidden="true" focusable="false">
      <g className="panda__leaves">
        <path d="M8 66c8-10 20-12 30-8-9 6-20 9-30 8Z" />
        <path d="M84 70c10-8 22-8 30-2-10 4-21 5-30 2Z" />
        <path d="M20 62c-2-9 2-17 10-21-1 9-4 16-10 21Z" />
      </g>
      <ellipse className="panda__white" cx="72" cy="50" rx="38" ry="19" />
      <path className="panda__black" d="M48 36c8-4 16-4 22 0-2 8-6 18-12 26-7-2-12-8-14-14Z" />
      <ellipse className="panda__black" cx="102" cy="58" rx="11" ry="8" />
      <ellipse className="panda__black" cx="48" cy="64" rx="12" ry="6" />
      <circle className="panda__black" cx="20" cy="27" r="7" />
      <circle className="panda__black" cx="47" cy="25" r="7" />
      <circle className="panda__white" cx="34" cy="43" r="19" />
      <ellipse className="panda__black" cx="26" cy="43" rx="6" ry="4.6" transform="rotate(-22 26 43)" />
      <ellipse className="panda__black" cx="42" cy="43" rx="6" ry="4.6" transform="rotate(22 42 43)" />
      <path className="panda__closed-eye" d="M23.2 43.6q2.8 2 5.6 0M39.2 43.6q2.8 2 5.6 0" />
      <ellipse className="panda__black" cx="34" cy="50" rx="2.6" ry="1.8" />
      <path className="panda__line" d="M31 53.5q3 2.6 6 0" />
    </svg>
  );
}

/** A bamboo stalk with leaves, like the ones framing the printed menu. Decorative only. */
export function BambooSprig({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 90 120" aria-hidden="true" focusable="false">
      <path className="bamboo__stalk" d="M20 120V64m0-6V22m0-6V0" />
      <path className="bamboo__node" d="M15 61h10M15 19h10" />
      <path className="bamboo__leaf" d="M22 58c14-10 34-12 52-6-16 8-34 10-52 6Z" />
      <path className="bamboo__leaf" d="M22 52c8-14 22-24 40-28-8 14-22 24-40 28Z" />
      <path className="bamboo__leaf" d="M22 16c12-6 28-6 42 0-14 6-28 6-42 0Z" />
      <path className="bamboo__leaf" d="M22 22c4 10 12 18 24 22-4-10-12-18-24-22Z" />
    </svg>
  );
}

function Leaf({ flip }: { flip?: boolean }) {
  return (
    <svg className={flip ? 'brand__leaf brand__leaf--flip' : 'brand__leaf'} viewBox="0 0 28 10" aria-hidden="true" focusable="false">
      <path d="M0 5h16" />
      <path d="M14 5c3-4 8-5 13-3-3 4-8 5-13 3Z" />
    </svg>
  );
}

/** Panda + SUKOON wordmark + tagline. `size="large"` is used on the sign-in screen. */
export function Brand({ size = 'compact' }: { size?: 'compact' | 'large' }) {
  return (
    <div className={`brand brand--${size}`}>
      <SleepingPanda className="brand__panda" />
      <div className="brand__text">
        <span className="brand__name">{storeInfo.name}</span>
        <span className="brand__tagline"><Leaf />{storeInfo.tagline}<Leaf flip /></span>
      </div>
    </div>
  );
}
