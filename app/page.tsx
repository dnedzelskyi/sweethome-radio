import { RADIO_STREAMS } from './constants/radio-streams';
import { RadioList } from './ui/RadioList';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <RadioList data={RADIO_STREAMS} />
      </main>
    </div>
  );
}
