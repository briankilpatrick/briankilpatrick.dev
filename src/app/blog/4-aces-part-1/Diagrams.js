const edge = '#6e7681'
const accent = 'var(--accent)'
const ink = 'var(--text-primary)'
const quiet = 'var(--text-secondary)'
const tint = 'var(--bg-tertiary)'
const good = 'var(--green)'
const red = '#f47067'

function Arrow({ id, fill = edge }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10z" fill={fill} />
    </marker>
  )
}

function Figure({ label, height, viewBox = '0 0 760 ' + height, caption, wide = true, children }) {
  return (
    <figure className="post-figure">
      <div className="post-figure-scroll">
        <svg viewBox={viewBox} style={{ minWidth: wide ? '600px' : 0, maxWidth: wide ? undefined : '480px', margin: '0 auto' }} role="img" aria-label={label} fontSize="13">
          {children}
        </svg>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export function LogoDiagram() {
  const cards = [
    { name: 'Product', suit: '♦', x: 215, turn: -10, colour: '#cf222e' },
    { name: 'Dev', suit: '♠', x: 325, turn: -3, colour: '#0d1117' },
    { name: 'QA', suit: '♣', x: 435, turn: 3, colour: '#0d1117' },
    { name: 'Release', suit: '♥', x: 545, turn: 10, colour: '#cf222e' },
  ]

  return (
    <Figure
      label="Four ace cards: Product is diamonds, Dev is spades, QA is clubs and Release is hearts"
      viewBox="150 0 460 210"
      wide={false}
      caption="An AI delivery team, one specialist per suit"
    >
      {cards.map(({ name, suit, x, turn, colour }) => (
        <g key={name}>
          <g transform={`rotate(${turn} ${x} 87)`} fill={colour}>
            <rect x={x - 45} y="24" width="90" height="126" rx="8" fill="#f6f8fa" stroke="#d0d7de" strokeWidth="1.25" />
            <text x={x - 33} y="48" fontSize="16" fontWeight="600">A</text>
            <text x={x - 33} y="66">{suit + '\uFE0E'}</text>
            <text x={x} y="102" textAnchor="middle" fontSize="42">{suit + '\uFE0E'}</text>
          </g>
          <text x={x} y="190" textAnchor="middle" fontWeight="600" fill={ink}>{name}</text>
        </g>
      ))}
    </Figure>
  )
}

function Box({ x, y, w, h = 56, name, body, dashed, main }) {
  const mid = x + w / 2
  return (
    <g>
      <rect
        x={x} y={y} width={w} height={h} rx="8"
        fill={main ? accent : 'none'} fillOpacity={main ? 0.12 : 1}
        stroke={main ? accent : edge} strokeWidth={main ? 2 : 1.25}
        strokeDasharray={dashed ? '4 4' : undefined}
      />
      {name && <text x={mid} y={y + 24} textAnchor="middle" fontWeight="600" fill={ink}>{name}</text>}
      <text x={mid} y={name ? y + 42 : y + 20} textAnchor="middle" fontSize="11.5" fill={quiet}>{body}</text>
    </g>
  )
}

export function ArchitectureDiagram() {
  const lines = [
    'M380 76V97', 'M330 154L104 193', 'M360 154L288 193', 'M400 154L472 193', 'M430 154L656 193',
    'M380 318V339', 'M170 396V417', 'M380 396V417', 'M590 396V417', 'M380 570V609',
  ]
  const plain = ['M104 250V262', 'M288 250V262', 'M472 250V262', 'M656 250V262', 'M104 294V318H656V294', 'M288 294V318', 'M472 294V318']

  return (
    <Figure
      label="I give the spec to an orchestrator, which runs four Aces. Each Ace has its own skill and reaches GitHub, Jira and Google Drive through MCP connectors. Braintrust and DuckDB are planned for measuring each run."
      height={690}
      caption="The Aces work through shared tools, never directly with each other"
    >
      <defs>
        <Arrow id="arch-arrow" />
        <Arrow id="arch-accent" fill={accent} />
      </defs>
      <g fill="none" stroke={edge} strokeWidth="1.25">
        {plain.map(d => <path key={d} d={d} />)}
        {lines.map(d => <path key={d} d={d} markerEnd="url(#arch-arrow)" />)}
      </g>
      <path d="M510 126H748V542H512" fill="none" stroke={accent} strokeWidth="1.25" strokeDasharray="4 4" markerEnd="url(#arch-accent)" />
      <Box x={290} y={20} w={180} name="Me" body="Spec in, review out" />
      <Box x={250} y={98} w={260} name="Orchestrator" body="Main Claude Code session" />
      <Box x={24} y={194} w={160} name="Product Ace" body="Epics and stories" />
      <Box x={208} y={194} w={160} name="Dev Ace" body="Code and unit tests" />
      <Box x={392} y={194} w={160} name="QA Ace" body="Tests vs spec" />
      <Box x={576} y={194} w={160} name="Release Ace" body="Releases and docs" />
      <Box x={24} y={262} w={160} h={32} body="Story skill" dashed />
      <Box x={208} y={262} w={160} h={32} body="Coding skill" dashed />
      <Box x={392} y={262} w={160} h={32} body="Testing skill" dashed />
      <Box x={576} y={262} w={160} h={32} body="Release skill" dashed />
      <Box x={120} y={340} w={520} name="MCP connectors" body="One access layer for every tool" dashed />
      <Box x={80} y={418} w={180} name="GitHub repos" body="Code, tests and docs" />
      <Box x={290} y={418} w={180} name="Jira board" body="Backlog, sprints, bugs" />
      <Box x={500} y={418} w={180} name="Google Drive" body="Project spec and notes" />
      <Box x={250} y={514} w={260} name="Braintrust" body="Planned: score every run" main />
      <text x="392" y="594" fontSize="11.5" fill={quiet}>Nightly export to the repo</text>
      <Box x={250} y={610} w={260} name="DuckDB" body="Planned: trends across nights" />
    </Figure>
  )
}

export function RolesDiagram() {
  const roles = [
    { name: 'Product Ace', model: 'Sonnet', x: 24, can: ['Read the spec in Drive', 'Write epics and stories', 'Write to docs/'], cant: ['Touch the code', 'Start or close tickets'] },
    { name: 'Dev Ace', model: 'Sonnet, Opus trial', x: 206, can: ['Write code in src/', 'Write and run tests', 'Merge to main', 'Move tickets to In QA'], cant: ['Close any ticket', 'Pass its own work'] },
    { name: 'QA Ace', model: 'Sonnet', x: 388, can: ['Read spec and tickets', 'Run all the tests', 'Pass or reopen tickets', 'Raise bugs'], cant: ['Edit the code', 'Fix what it finds'] },
    { name: 'Release Ace', model: 'Sonnet', x: 570, can: ['Version and tag builds', 'Back out failed work', 'Write notes and report', 'Close or return tickets'], cant: ['Edit the code', 'Release without QA'] },
  ]

  return (
    <Figure
      label="What each Ace can and can't do, and the model it runs on"
      height={356}
      caption="Each Ace gets only the access its job needs"
    >
      <defs><Arrow id="roles-arrow" /></defs>
      <Box x={24} y={12} w={712} h={54} name="Orchestrator, on Sonnet" body="Hands out the work and keeps the night on schedule" />
      {roles.map(({ name, model, x, can, cant }) => (
        <g key={name} fontSize="11.5">
          <path d={`M${x + 83} 66V91`} fill="none" stroke={edge} strokeWidth="1.25" markerEnd="url(#roles-arrow)" />
          <rect x={x} y="92" width="166" height="244" rx="8" fill="none" stroke={edge} strokeWidth="1.25" />
          <text x={x + 83} y="116" textAnchor="middle" fontSize="13" fontWeight="600" fill={ink}>{name}</text>
          <rect x={x + 16} y="126" width="134" height="24" rx="12" fill={tint} />
          <text x={x + 83} y="142" textAnchor="middle" fontWeight="600" fill={ink}>{model}</text>
          <text x={x + 16} y="176" fontWeight="600" fill={good}>Can</text>
          {can.map((line, i) => <text key={line} x={x + 16} y={196 + i * 16} fill={ink}>{line}</text>)}
          <line x1={x + 16} y1="260" x2={x + 150} y2="260" stroke="var(--border)" />
          <text x={x + 16} y="284" fontWeight="600" fill={red}>Can&apos;t</text>
          {cant.map((line, i) => <text key={line} x={x + 16} y={304 + i * 16} fill={ink}>{line}</text>)}
        </g>
      ))}
    </Figure>
  )
}
