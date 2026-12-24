import { useRef, useState, type FormEvent } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { PROFILE } from '../../data';

interface TerminalLine {
  kind: 'cmd' | 'out';
  text: string;
}

const CLI_PRESETS: Record<string, string> = {
  whoami: `${PROFILE.name} (${PROFILE.age}) · ${PROFILE.degree} · Section ${PROFILE.sectionCode} @ LPU · From ${PROFILE.hometown}.`,
  section: `Current LPU Section: ${PROFILE.sectionCode} | Semester 1 Role: Class Representative (CR).`,
  ncc: "NCC 'A' Certificate — Alpha Grade! Trained in drill discipline, composure, and group leadership.",
  messi: 'Lionel Messi (#10, Argentina 2022 World Cup Champion) — Vision, composure & unselfish playmaking.',
  barca: 'FC Barcelona (Més que un club) — Creativity, precision passing & team chemistry.',
  skills: 'Core: HTML5, CSS3, JavaScript, Python | Learning Next: React | Superpower: Leadership, CR & Communication.',
  achievements: "City Champion (Football Striker), NCC 'A' Alpha Grade, Sem 1 CR, School Sports & Activity Organizer, Hackathons.",
  projects: '01 Stillpage | 02 Is This Internship Real? | 03 UniDeals (CSE 326) | 04 Smart Glove | 05 Gesture AI | 06 Wind of Tsushima',
  contact: `Email: ${PROFILE.email} | GitHub: @siddharthbora1908 | LinkedIn: siddharth-bora-623938370 | IG: @siddharth_bora_19`,
  help: 'Commands: whoami, section, ncc, messi, barca, skills, achievements, projects, contact, clear',
};

export function TerminalWidget() {
  const [cliLines, setCliLines] = useState<TerminalLine[]>([
    { kind: 'out', text: `Siddharth #10 Telemetry CLI (${PROFILE.sectionCode}) ready. Click a tag or type "help".` },
  ]);
  const [input, setInput] = useState('');
  const outputRef = useRef<HTMLDivElement>(null);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setCliLines([{ kind: 'out', text: 'Terminal cleared. Try "whoami", "ncc", "messi", or "skills".' }]);
      return;
    }
    const response =
      CLI_PRESETS[cmd] ?? `Unknown command "${cmd}". Try: whoami, section, ncc, messi, barca, skills, clear`;

    setCliLines((prev) => [...prev, { kind: 'cmd', text: cmd }, { kind: 'out', text: response }]);
    window.setTimeout(() => {
      if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }, 20);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#070908] p-5 font-telemetry">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#A50044]" />
            <span className="h-3 w-3 rounded-full bg-[#D2FF00]" />
            <span className="h-3 w-3 rounded-full bg-[#38BDF8]" />
            <span className="ml-2 flex items-center gap-1.5 text-xs text-neutral-300">
              <TerminalIcon className="h-3.5 w-3.5 text-[#D2FF00]" />
              siddharth@{PROFILE.sectionCode.toLowerCase()}:~#10
            </span>
          </div>
          <span className="text-[11px] text-neutral-500">INTERACTIVE SHELL</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {['whoami', 'ncc', 'section', 'messi', 'barca', 'skills', 'achievements', 'clear'].map(
            (cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-[#D2FF00] transition hover:border-[#D2FF00] hover:bg-[#D2FF00]/10 cursor-pointer"
              >
                {cmd}
              </button>
            )
          )}
        </div>

        <div
          ref={outputRef}
          className="mt-4 h-56 space-y-2 overflow-y-auto rounded-2xl border border-white/10 bg-[#0B0E0D] p-3.5 text-xs leading-relaxed"
        >
          {cliLines.map((line, i) => (
            <div
              key={i}
              className={line.kind === 'cmd' ? 'text-white font-semibold' : 'text-neutral-300 pl-3'}
            >
              {line.kind === 'cmd' ? (
                <>
                  <span className="text-[#D2FF00]">$ </span>
                  {line.text}
                </>
              ) : (
                line.text
              )}
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-3 flex items-center gap-2 rounded-xl border border-white/12 bg-[#0B0E0D] px-3 py-2"
      >
        <span className="text-xs font-bold text-[#D2FF00]">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a command (ncc, section, messi, skills...)"
          aria-label="Portfolio terminal input"
          className="w-full bg-transparent text-xs text-white placeholder-neutral-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-[#D2FF00] px-2.5 py-1 text-[11px] font-bold text-[#0B0E0D] cursor-pointer"
        >
          Run
        </button>
      </form>
    </div>
  );
}
