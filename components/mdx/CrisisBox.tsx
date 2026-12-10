// Crisis lines at the top of mental health pages. Numbers come from the official Tele-MANAS page and the
// national emergency number. Server component, no JS. Tel links work on phones.
export interface CrisisBoxProps {
  readonly region?: 'IN';
}

export function CrisisBox({ region = 'IN' }: CrisisBoxProps) {
  if (region !== 'IN') return null;
  return (
    <aside
      aria-label="Crisis support"
      className="not-prose my-6 rounded-lg border-2 border-red-400 bg-red-50 p-4 text-red-950 dark:border-red-700 dark:bg-red-950/40 dark:text-red-50"
    >
      <p className="m-0 text-base font-semibold">If you are in danger now, get help now</p>
      <ul className="mt-2 mb-0 list-disc space-y-1 pl-5 text-sm">
        <li>
          Emergency: call{' '}
          <a className="font-semibold underline" href="tel:112">
            112
          </a>{' '}
          or go to the nearest hospital emergency department.
        </li>
        <li>
          Tele-MANAS (free, any time, many languages):{' '}
          <a className="font-semibold underline" href="tel:14416">
            14416
          </a>{' '}
          or{' '}
          <a className="font-semibold underline" href="tel:18008914416">
            1-800-891-4416
          </a>
          .
        </li>
      </ul>
    </aside>
  );
}
