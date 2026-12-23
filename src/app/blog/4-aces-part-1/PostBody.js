import { LogoDiagram, ArchitectureDiagram, RolesDiagram } from './Diagrams'

export default function PostBody() {
  return (
    <>
      <h2>Why I’m doing this</h2>
      <p>I’m building a software delivery team made entirely of AI agents. The plan is to hand it a spec and see how close it gets to what I had in my head.</p>
      <p>I’ve spent around 13 years in engineering, starting hands-on in QA and development before moving into leading teams. I’ve seen plenty of delivery processes work well and plenty fall apart, usually at the handoffs between people rather than inside anyone’s own work. So when everyone started talking about AI agents doing “the work of a team”, my first question wasn’t whether an agent can write code. It was whether a group of agents can deliver together.</p>
      <p>This post covers the plan and the setup so far. Part two will cover what they actually build.</p>
      <h2>The idea: four Aces</h2>
      <p>I called it 4 Aces mostly because it sounds a lot better than “4 agents”, but the name earns its place. An ace is the best card in the pack, and each of these agents is meant to be the specialist in one job, the same way a small delivery team splits its work.</p>
      <LogoDiagram />
      <p>Each Ace also gets its own suit, partly for fun and partly because it makes the morning reports much easier to scan.</p>
      <table>
        <thead><tr><th>Ace</th><th>Suit</th><th>Role</th><th>What it produces</th></tr></thead>
        <tbody>
          <tr><td>Product Ace</td><td>♦︎ Diamonds, because it finds the value worth building</td><td>Product owner and designer</td><td>Epics, user stories, acceptance criteria, a prioritised backlog</td></tr>
          <tr><td>Dev Ace</td><td>♠︎ Spades, because it does the digging</td><td>Developer</td><td>Code and unit tests, one ticket at a time</td></tr>
          <tr><td>QA Ace</td><td>♣︎ Clubs, because it carries the big stick at the quality gate</td><td>Tester</td><td>Test results against the ticket and the original spec, plus bug reports</td></tr>
          <tr><td>Release Ace</td><td>♥︎ Hearts, because it puts the work into users’ hands</td><td>Release manager</td><td>Versioned builds, releases, release notes and user documentation</td></tr>
        </tbody>
      </table>
      <p>I’ll write the spec, review the backlog before anything gets built, and review each release at the end. In between, I want them to work as independently as possible. The question I want answered is simple: given a clear spec, how close does an AI team get to what I was actually thinking?</p>
      <h2>How it’s wired</h2>
      <p>I’ve only started building the framework, so this is the design I’m working to. The repo, the Jira board and the Product Ace are in place. The other three Aces come next.</p>
      <p>Everything runs in Claude Code on my Mac. A main session acts as the orchestrator and hands work to four subagents. Each Ace is a short definition file that sets its role, its rules and which model it runs on.</p>
      <h3>Skills</h3>
      <p>Each Ace gets its own skill: a folder in the repo, under <code>.claude/skills</code>, holding a SKILL.md file of instructions plus any templates it needs. Skills only load when an Ace needs them, so they don’t crowd its working memory until they’re useful.</p>
      <p>The Product Ace’s story skill sets what a good user story and acceptance criteria look like. The Dev Ace’s coding skill holds the coding standards and the rule that every commit includes tests and references a Jira ticket. The QA Ace’s testing skill explains how to test against the spec, and the Release Ace’s skill covers versioning, builds, release notes and user docs.</p>
      <p>On top of those sit the team rules, a single file that every Ace reads. It covers how we use Jira, how code gets merged and tested, and what no Ace is ever allowed to do. That keeps the whole team working the same way without repeating it four times.</p>
      <h3>MCP connectors</h3>
      <p>The easiest way to think about MCP is as a plug adaptor, not a storage cupboard. The documents and data live in the tools themselves, and the MCP connectors are what let the Aces reach into them.</p>
      <p>The project spec lives in Google Drive, where I can write and edit it from anywhere. The Product Ace copies it into the repo before each sprint, so the whole team works from the same version all night. Jira holds the board, and GitHub holds the code, tests and docs. Later I’ll add Braintrust, which records what each Ace does, so I can score the runs instead of relying on gut feel.</p>
      <ArchitectureDiagram />
      <p>I only talk to the orchestrator. The Aces never talk to each other directly, only through the repo and the board. Once they’re added, Braintrust will record every run and DuckDB will track the trends across nights.</p>
      <h2>The rules of the game</h2>
      <p>The Aces follow the same rules I’d expect from a human team, because the rules are where most delivery problems start. Every ticket moves across a Jira board in five columns: To Do, In Progress, In QA, Ready for Release and Done.</p>
      <ol>
        <li>The Product Ace turns my spec into epics and stories, and I review that backlog before anything gets built. Then each night it picks the next few stories and creates a sprint for that night’s work.</li>
        <li>The Dev Ace picks up one story at a time, writes the code and its unit tests, and merges it to main once every test passes. Every commit message carries the Jira ticket number.</li>
        <li>The QA Ace tests it on main, alongside everything else that’s been built: integration tests first, then exploratory testing against both the ticket and the spec.</li>
        <li>If QA is happy, the ticket moves to Ready for Release. If not, QA reopens it with comments, and Dev fixes it before starting anything new.</li>
        <li>At the end of the night, the Release Ace runs the tests one last time, tags a version and writes the release notes. Only then is a ticket Done.</li>
      </ol>
      <p>Two rules matter more than the rest. No Ace signs off its own work, which is plain separation of duties and stops anyone marking their own homework. And nothing gets released unless QA has passed it. If a story is still failing when the night ends, it’s backed out and goes into the next sprint.</p>
      <p>Because every commit carries a ticket number, I should be able to trace any line of code back to a story, and from there to the part of the spec it came from.</p>
      <h2>Who does what</h2>
      <p>Each Ace can only touch what its job needs. That keeps the separation of duties real, and it matters even more once the team is working unattended at night.</p>
      <RolesDiagram />
      <p>The obvious question is why they aren’t all on Opus, the stronger model. The answer is budget, which I’ll come to next: a stronger model uses up my allowance faster, so every Ace starts on Sonnet.</p>
      <p>Some would argue the Dev Ace should get the strongest model, and they may be right: better code first time means fewer trips back from QA. I’d rather measure that than guess. After a few nights on Sonnet as a baseline, I’ll move only the Dev Ace to Opus and compare the stories finished, the work QA sends back and the usage each night.</p>
      <h2>Running it on a budget</h2>
      <p>I’m running all of this on a standard Claude Pro plan, which means real limits. Usage is capped per five-hour window and per week, and it’s the same allowance I use for everything else, so a heavy day of chat leaves less for the team. The best model available doesn’t help if the team runs out at 3am with the work half done.</p>
      <p>So the budget is managed the way you’d manage a real team’s capacity. Sprints start small, at three stories, and grow only once I’ve seen what a sprint actually costs. The night is also planned to fit inside a single five-hour window, with enough held back to finish properly and write the report.</p>
      <p>Once the supervised sprints are working, every night becomes a sprint:</p>
      <ul>
        <li><strong>01:30</strong> The Product Ace pulls the latest spec, picks the stories and starts the sprint</li>
        <li><strong>02:00</strong> Dev and QA build and test, one story at a time</li>
        <li><strong>05:00</strong> No new stories start, or earlier if 80% of the window has been used</li>
        <li><strong>05:30</strong> The Release Ace runs the final tests, tags the version and writes the release notes</li>
        <li><strong>06:00</strong> Everything stops, and the report is waiting for me</li>
      </ul>
      <h3>The report waiting in the morning</h3>
      <p>The most important thing the team produces each night isn’t the code, it’s the report. It’s sitting in the repo when I sit down with a coffee, and it tells me:</p>
      <ul>
        <li>which tickets were finished, which are still in QA and which bounced back</li>
        <li>how long each ticket and each Ace took</li>
        <li>what the Release Ace built, with the version number and release notes</li>
        <li>anything that needs my decision, like an unclear requirement or a story that had to be backed out</li>
        <li>where the night stopped, so the next sprint picks up cleanly</li>
      </ul>
      <p>Reading that report and checking what was built is effectively my daily stand-up with the team. It’s also where I’ll score each night against the spec, which is what part two will be built on.</p>
      <h3>Keeping the data</h3>
      <p>Braintrust’s free plan only keeps data for 14 days, which is no good for a project I want to look back on over weeks. So the last job of every night will be to export that night’s Braintrust data into the repo. The orchestrator will also add one row to a metrics file: tickets finished, bounces, QA rejections, average cycle time, overall score and usage.</p>
      <p>Braintrust will be my microscope for a single night, replaying exactly what an Ace did and why. For the trends across nights I’ll use DuckDB, a small free database that runs on my Mac and queries a whole folder of exported files with plain SQL, with no server to set up. That’s where the charts for part two will come from.</p>
      <h2>What I’m watching for</h2>
      <p>I’m not expecting a smooth run, and honestly I’d be a bit disappointed if I got one. The interesting part is the friction between the Aces, because that’s where real teams struggle too.</p>
      <p>I did think about planting deliberate traps in the spec, like an ambiguous requirement or two that contradict each other. I’ve decided not to. Between my own notes, the gaps I’ll leave in the setup without realising and the access issues that always turn up, the team will find plenty of real problems without me inventing any. A more honest test is to write the spec as well as I can and see what happens.</p>
      <p>The handoff between Dev and QA is the one I’m most curious about. Does QA push back properly, or does it go easy? Does Dev fix the code, or quietly change the test until it passes? Does the Product Ace ask about anything unclear, or just make an assumption and carry on? Those are the same questions I’d be asking about a new human team in its first few sprints.</p>
      <p>Before sprint one I’ll write down my own prediction of what the finished product will look like and where the team will struggle. That gives me something honest to compare against.</p>
      <h2>What’s next</h2>
      <p>Next is to finish building the framework, connect everything together and kick off the first overnight run.</p>
      <p>The Product Ace has already given me a taste of what’s coming. On its first run, in about seven and a half minutes, it turned my spec into 4 epics and 43 stories and raised eight questions, each with the assumption it had made. Two of those turned out to be real mistakes in my spec.</p>
      <p>It also gave me the friction I was hoping for. I’d told it to keep every story small, and it did, so well that the backlog came out three times bigger than I’d planned. A sensible rule on its own, with an unexpected result. Very familiar from human teams.</p>
      <p>The other early lesson was about access. “Never delete tickets” is a policy, and it only works if the agent chooses to follow it. Taking the delete tool away is a control. It’s the same lesson as privileged access with people.</p>
      <p>I’ll write up the outcome in part two: what they built, how close it came to what I had in mind, where it went wrong, and what that says about using AI agents as a delivery team rather than as a single clever assistant.</p>
    </>
  )
}
