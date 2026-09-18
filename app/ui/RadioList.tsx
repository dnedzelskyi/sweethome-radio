'use client';

import { useRef } from 'react';
import { RADIO_STREAMS } from '../constants/radio-streams';

type RadioStream = (typeof RADIO_STREAMS)[0];
export function RadioList({ data }: { data: RadioStream[] }) {
  const players = useRef(new Map<number, HTMLAudioElement>());

  const getStationColor = (id: number) => {
    const hue = Math.abs((id * 277.508) % 360);
    return `linear-gradient(135deg, hsl(${hue} 70% 92%), hsl(${(hue + 40) % 360} 70% 82%))`;
  };
  const handleRef = (id: number, element: HTMLElement | null) => {
    players.current.set(id, element as HTMLAudioElement);
  };
  const handlePlay = (id: number) => {
    for (const [key, player] of players.current.entries()) {
      if (key !== id) {
        player.pause();
      }
    }
  };
  const handlePause = (player: HTMLElement) => {
    (player as HTMLAudioElement)?.load();
  };

  return (
    <ul className="grid list-none grid-cols-1 gap-8 p-8 sm:grid-cols-2 lg:grid-cols-3">
      {data.map(({ id, name, url }) => (
        <li key={id}>
          <figure
            className="m-0 flex h-32 flex-col justify-between rounded-xl border border-zinc-200 p-2 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            style={{ backgroundImage: getStationColor(id) }}>
            <figcaption className="text-center text-lg font-semibold text-zinc-600">
              {name}
            </figcaption>
            <audio
              className="w-auto shrink-0"
              ref={(element) => handleRef(id, element)}
              controls
              src={url}
              preload="none"
              onPlay={() => handlePlay(id)}
              onPause={({ currentTarget }) => handlePause(currentTarget)}
            />
          </figure>
        </li>
      ))}
    </ul>
  );
}
