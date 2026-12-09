import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import TiltCard from './TiltCard'

const SHELL = 'portfolio-shell v8.0'
const PROMPT = 'guest@portfolio ~'

// The scripted intro that types itself out first (the "animation").
const INTRO_SEQUENCE = [
  { cmd: 'whoami', output: 'Nagesh N Nazare' },
  { cmd: 'role', output: 'Staff Engineer, R&D @ Synopsys' },
  { cmd: 'experience', output: '8+ years | Systems & Performance Engineering' },
  { cmd: 'skills', output: 'C/C++17 • CUDA • x86 ASM • Python • Verilog' },
]

// Commands available once the prompt is interactive.
const RESPONSES = {
  help: [
    'Available commands:',
    '  whoami      about me',
    '  role        current position',
    '  experience  years in the field',
    '  skills      tech I work with',
    '  focus       what I optimize',
    '  impact      results shipped',
    '  projects    things I have built',
    '  contact     how to reach me',
    '  clear       clear the screen',
  ],
  whoami: ['Nagesh N Nazare'],
  role: ['Staff Engineer, R&D @ Synopsys'],
  experience: ['8+ years | Systems & Performance Engineering'],
  skills: ['C/C++17 • CUDA • x86 ASM • Python • Verilog'],
  focus: ['Runtime optimization • Multi-threading • EDA'],
  impact: ['50+ customer escalations • 20+ features shipped'],
  projects: [
    'gzip-knn-classifier — k-NN text classifier via gzip/NCD (C++17)',
    'cynide              — AoT compiler w/ LLVM backend',
    'lldb                — console pane contribution to LLVM',
    "type 'repos' to explore 24 know-how repos & interactive docs",
    "type 'contact' to get in touch",
  ],
  repos: [
    '24 GitHub repos & 10 interactive hosted documentation sites:',
    '• 100days-of-llvm, cuda-know-hows, cynide, gzip-knn-classifier',
    '• how-to-stl, htmler.sh, nasm-know-hows, pytorch-know-hows, recos, scorch',
    'Explore the Git Repos section on this page!',
  ],
  contact: ['linkedin.com/in/nagesh-n-nazare', 'github.com/nageshnnazare'],
  sudo: ["nice try — you don't have permission to do that :)"],
  ls: ['about  awards  skills  projects  repos  publications  contact'],
}

const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Terminal3D() {
  const [history, setHistory] = useState([{ type: 'output', text: `${SHELL} — booting…` }])
  const [step, setStep] = useState(0)
  const [typing, setTyping] = useState('')
  const [interactive, setInteractive] = useState(false)
  const [input, setInput] = useState('')
  const [past, setPast] = useState([])
  const [pastIdx, setPastIdx] = useState(-1)
  const [caretPos, setCaretPos] = useState(0)
  const [cursor, setCursor] = useState(true)
  const termRef = useRef(null)
  const inputRef = useRef(null)

  // Blinking block cursor for both intro and interactive phases.
  useEffect(() => {
    const blink = setInterval(() => setCursor((c) => !c), 530)
    return () => clearInterval(blink)
  }, [])

  // Auto-scroll on any new content.
  useEffect(() => {
    if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight
  }, [history, typing, interactive, input])

  // Intro animation: type each scripted command, print its output, then hand
  // over to the interactive prompt. Reduced-motion users get it instantly.
  useEffect(() => {
    if (interactive) return

    if (step >= INTRO_SEQUENCE.length) {
      setHistory((h) => [...h, { type: 'output', text: "type 'help' to explore, or try a command" }])
      setInteractive(true)
      return
    }

    const { cmd, output } = INTRO_SEQUENCE[step]

    if (prefersReduced()) {
      setHistory((h) => [...h, { type: 'input', text: cmd }, { type: 'output', text: output }])
      setStep((s) => s + 1)
      return
    }

    let i = 0
    setTyping('')
    const typer = setInterval(() => {
      i += 1
      setTyping(cmd.slice(0, i))
      if (i >= cmd.length) {
        clearInterval(typer)
        setTimeout(() => {
          setTyping('')
          setHistory((h) => [...h, { type: 'input', text: cmd }, { type: 'output', text: output }])
          setStep((s) => s + 1)
        }, 320)
      }
    }, 55)

    return () => clearInterval(typer)
  }, [step, interactive])

  const run = (raw) => {
    const cmd = raw.trim().toLowerCase()
    const entries = [{ type: 'input', text: raw }]
    if (cmd === 'clear') {
      setHistory([])
      return
    }
    if (cmd === '') {
      setHistory((h) => [...h, ...entries])
      return
    }
    const out = RESPONSES[cmd]
    if (out) out.forEach((line) => entries.push({ type: 'output', text: line }))
    else entries.push({ type: 'error', text: `command not found: ${cmd} — try 'help'` })
    setHistory((h) => [...h, ...entries])
  }

  const onSubmit = (e) => {
    e.preventDefault()
    run(input)
    if (input.trim()) setPast((p) => [input, ...p])
    setPastIdx(-1)
    setInput('')
    setCaretPos(0)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setPastIdx((i) => {
        const next = Math.min(i + 1, past.length - 1)
        if (past[next] !== undefined) {
          setInput(past[next])
          setCaretPos(past[next].length)
        }
        return next
      })
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setPastIdx((i) => {
        const next = Math.max(i - 1, -1)
        const val = next === -1 ? '' : past[next]
        setInput(val)
        setCaretPos(val.length)
        return next
      })
    }
  }

  const syncCaret = (e) => {
    setCaretPos(e.currentTarget.selectionStart ?? e.currentTarget.value.length)
  }

  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -10 }}
      whileInView={{ opacity: 1, rotateY: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="w-full h-full"
      style={{ perspective: 1200 }}
    >
      <TiltCard className="rounded-2xl h-full" tiltIntensity={12} glare>
        <div
          className="rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 h-full flex flex-col terminal-window transition-colors duration-300"
          style={{ fontFamily: "'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" }}
          onClick={() => interactive && inputRef.current?.focus()}
        >
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-2.5 shrink-0 terminal-titlebar transition-colors duration-300">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-3 text-xs terminal-prompt-text">{PROMPT}</span>
          </div>

          {/* Terminal body */}
          <div ref={termRef} className="p-4 text-sm leading-6 space-y-0.5 flex-1 min-h-0 overflow-y-auto">
            {history.map((line, i) => {
              if (line.type === 'input') {
                return (
                  <div key={i} className="flex items-center gap-2 min-h-6">
                    <span className="terminal-accent">❯</span>
                    <span className="terminal-input-text">{line.text}</span>
                  </div>
                )
              }
              return (
                <div
                  key={i}
                  className={`ml-5 whitespace-pre-wrap ${
                    line.type === 'error' ? 'text-red-500 dark:text-red-400' : 'terminal-output-text'
                  }`}
                >
                  {line.text}
                </div>
              )
            })}

            {/* Intro typing line */}
            {!interactive && (
              <div className="flex items-center gap-2 min-h-6">
                <span className="terminal-accent">❯</span>
                <span className="terminal-input-text inline-flex items-center min-h-6">
                  {typing}
                  <span
                    className={`inline-block w-2.5 h-5 ml-0.5 ${
                      cursor ? 'terminal-cursor' : 'bg-transparent'
                    }`}
                  />
                </span>
              </div>
            )}

            {/* Interactive prompt */}
            {interactive && (
              <form onSubmit={onSubmit} className="flex items-center gap-2 min-h-6">
                <span className="terminal-accent">❯</span>
                <div className="relative flex-1 min-w-0">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none flex items-center min-h-6 leading-6 whitespace-pre overflow-hidden terminal-input-text"
                  >
                    <span>{input.slice(0, caretPos)}</span>
                    {caretPos < input.length ? (
                      <span className={cursor ? 'terminal-cursor text-[#171612]' : ''}>
                        {input[caretPos]}
                      </span>
                    ) : (
                      <span
                        className={`inline-block w-2.5 h-5 ${input ? 'ml-0.5' : ''} ${
                          cursor ? 'terminal-cursor' : 'bg-transparent'
                        }`}
                      />
                    )}
                    <span>{input.slice(caretPos + 1)}</span>
                    {!input && (
                      <span className="ml-2 text-[#96a78e]">type a command…</span>
                    )}
                  </div>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value)
                      syncCaret(e)
                    }}
                    onKeyDown={onKeyDown}
                    onKeyUp={syncCaret}
                    onClick={syncCaret}
                    onSelect={syncCaret}
                    spellCheck={false}
                    autoComplete="off"
                    aria-label="Terminal input"
                    className="terminal-input-text absolute inset-0 w-full h-full bg-transparent outline-none leading-6"
                    style={{ color: 'transparent', caretColor: 'transparent' }}
                  />
                </div>
              </form>
            )}
          </div>
        </div>
      </TiltCard>
    </motion.div>
  )
}
