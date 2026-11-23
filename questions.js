// Built-in question bank. Keywords are the ideas a good answer usually mentions;
// scoring.js matches them loosely (validate also matches validation).
export const ROLES = {
  software: {
    label: 'Software Engineer',
    questions: [
      { q: 'Tell me about a project you built. What was your role and what did you learn?', keywords: ['project', 'built', 'role', 'team', 'learned', 'challenge', 'result', 'users'] },
      { q: 'How do you find and fix a bug that is hard to reproduce?', keywords: ['log', 'reproduce', 'debug', 'test', 'isolate', 'root', 'monitor', 'hypothesis'] },
      { q: 'Explain the difference between a process and a thread.', keywords: ['process', 'thread', 'memory', 'share', 'concurrency', 'context', 'isolated'] },
      { q: 'How would you design a URL shortener?', keywords: ['hash', 'database', 'cache', 'scale', 'redirect', 'unique', 'collision', 'reads'] },
      { q: 'Describe a time you disagreed with a teammate on a technical decision.', keywords: ['listened', 'data', 'trade', 'agreed', 'compromise', 'result', 'team'] },
      { q: 'What happens when you type a URL into the browser and press Enter?', keywords: ['dns', 'tcp', 'http', 'server', 'request', 'response', 'render', 'tls'] },
      { q: 'How do you make sure your code is good before you ship it?', keywords: ['tests', 'review', 'lint', 'edge', 'refactor', 'automated', 'readable'] },
    ],
  },
  analyst: {
    label: 'Data Analyst',
    questions: [
      { q: 'Walk me through how you would clean a messy dataset.', keywords: ['missing', 'duplicates', 'outliers', 'types', 'null', 'format', 'validate', 'consistent'] },
      { q: 'What is the difference between a LEFT JOIN and an INNER JOIN?', keywords: ['join', 'left', 'inner', 'match', 'null', 'row', 'table'] },
      { q: 'Sales dropped last month. How would you find out why?', keywords: ['segment', 'trend', 'compare', 'season', 'region', 'cause', 'data', 'chart'] },
      { q: 'Tell me about a dashboard or report you made. Who used it?', keywords: ['kpi', 'stakeholder', 'chart', 'metric', 'insight', 'decision', 'filter'] },
      { q: 'How do you decide which chart to use?', keywords: ['compare', 'trend', 'distribution', 'bar', 'line', 'scatter', 'audience'] },
      { q: 'What is a p-value, in simple words?', keywords: ['probability', 'null', 'hypothesis', 'chance', 'significance', 'evidence'] },
      { q: 'How do you check that your analysis is correct?', keywords: ['validate', 'cross', 'sample', 'totals', 'peer', 'review', 'assumptions'] },
      { q: 'What is the difference between mean, median and mode, and when would you use each?', keywords: ['mean', 'median', 'mode', 'average', 'outlier', 'skew', 'middle', 'frequent'] },
      { q: 'How would you explain a correlation to a manager who is not technical?', keywords: ['correlation', 'causation', 'relationship', 'direction', 'strength', 'example', 'plain', 'cause'] },
      { q: 'What is a window function in SQL, and when would you use one?', keywords: ['window', 'partition', 'over', 'rank', 'running', 'order', 'lag', 'row'] },
    ],
  },
  marketing: {
    label: 'Marketing',
    questions: [
      { q: 'How would you launch a new product on a small budget?', keywords: ['audience', 'channel', 'social', 'content', 'budget', 'measure', 'target', 'campaign'] },
      { q: 'Which metrics would you track for a social media campaign?', keywords: ['reach', 'engagement', 'clicks', 'conversion', 'ctr', 'followers', 'roi', 'impressions'] },
      { q: 'Tell me about a campaign you admire, and why.', keywords: ['audience', 'message', 'brand', 'emotion', 'result', 'creative', 'story'] },
      { q: 'How do you define a target audience?', keywords: ['demographic', 'persona', 'research', 'behaviour', 'needs', 'segment', 'survey'] },
      { q: 'A campaign is underperforming. What do you do?', keywords: ['data', 'test', 'creative', 'audience', 'budget', 'analyse', 'adjust'] },
      { q: 'How would you use SEO to grow website traffic?', keywords: ['keywords', 'content', 'backlinks', 'search', 'ranking', 'page', 'technical'] },
      { q: 'How do you measure brand awareness?', keywords: ['survey', 'search', 'mentions', 'reach', 'recall', 'share', 'traffic'] },
    ],
  },
  sales: {
    label: 'Sales',
    questions: [
      { q: 'Sell me this pen.', keywords: ['need', 'question', 'benefit', 'value', 'problem', 'close', 'customer'] },
      { q: 'A customer says your product is too expensive. What do you say?', keywords: ['value', 'listen', 'benefit', 'roi', 'compare', 'objection', 'options'] },
      { q: 'Tell me about a time you missed a target. What did you change?', keywords: ['target', 'pipeline', 'learned', 'plan', 'follow', 'improved', 'result'] },
      { q: 'How do you build a pipeline of new leads?', keywords: ['prospect', 'referral', 'linkedin', 'calls', 'email', 'network', 'qualify', 'follow'] },
      { q: 'How do you keep a long-term client happy?', keywords: ['trust', 'follow', 'check', 'listen', 'feedback', 'relationship', 'support'] },
      { q: 'What do you do in the first five minutes of a sales call?', keywords: ['rapport', 'questions', 'agenda', 'needs', 'listen', 'research'] },
      { q: 'How do you know when a deal is ready to close?', keywords: ['budget', 'decision', 'timeline', 'signals', 'needs', 'objections', 'commit'] },
    ],
  },
  frontend: {
    label: 'Frontend Developer',
    questions: [
      { q: 'How do you make a web page load quickly?', keywords: ['bundle', 'lazy', 'cache', 'images', 'compress', 'render', 'size', 'network'] },
      { q: 'What is the difference between let, const and var?', keywords: ['scope', 'hoisting', 'block', 'const', 'reassign', 'function', 'let'] },
      { q: 'How do you make a web page accessible to people who use a screen reader?', keywords: ['aria', 'labels', 'keyboard', 'contrast', 'focus', 'alt', 'semantic', 'screen'] },
      { q: 'Explain the CSS box model.', keywords: ['margin', 'border', 'padding', 'content', 'width', 'box', 'sizing'] },
      { q: 'How do you manage state in a large React app?', keywords: ['state', 'props', 'context', 'store', 'reducer', 'lift', 'server', 'cache'] },
      { q: 'What is the difference between client-side and server-side rendering?', keywords: ['browser', 'server', 'html', 'hydration', 'seo', 'first', 'render', 'speed'] },
      { q: 'How do you test a user interface?', keywords: ['unit', 'integration', 'e2e', 'browser', 'selector', 'mock', 'snapshot', 'user'] },
      { q: 'Tell me about a UI bug that was hard to find. How did you fix it?', keywords: ['reproduce', 'browser', 'console', 'devtools', 'cause', 'fix', 'regression', 'test'] },
      { q: 'How do you build a layout that works on phones and on desktops?', keywords: ['responsive', 'breakpoint', 'flex', 'grid', 'mobile', 'viewport', 'fluid', 'touch'] },
      { q: 'What do you check in a code review of front-end changes?', keywords: ['visual', 'accessibility', 'performance', 'naming', 'review', 'screenshot', 'consistent', 'test'] },
    ],
  },
  backend: {
    label: 'Backend Developer',
    questions: [
      { q: 'How would you design a REST API for a shopping cart?', keywords: ['endpoint', 'resource', 'status', 'json', 'cart', 'auth', 'version', 'validate'] },
      { q: 'What is an index in a database, and what does it cost?', keywords: ['index', 'query', 'lookup', 'write', 'storage', 'slow', 'btree', 'scan'] },
      { q: 'How do you keep an API safe from abuse?', keywords: ['rate', 'limit', 'auth', 'token', 'validate', 'input', 'quota', 'throttle'] },
      { q: 'What happens when two requests update the same row at the same time?', keywords: ['lock', 'transaction', 'race', 'isolation', 'conflict', 'atomic', 'version', 'commit'] },
      { q: 'How do you handle a failed call to another service?', keywords: ['timeout', 'retry', 'backoff', 'circuit', 'fallback', 'idempotent', 'log', 'alert'] },
      { q: 'What is the difference between a queue and a cache?', keywords: ['queue', 'cache', 'async', 'message', 'ttl', 'consumer', 'memory', 'order'] },
      { q: 'How do you run a database migration on a live system?', keywords: ['migration', 'backup', 'rollback', 'downtime', 'schema', 'test', 'staging', 'batch'] },
      { q: 'Tell me about a production incident you helped fix.', keywords: ['incident', 'logs', 'cause', 'fix', 'monitor', 'timeline', 'review', 'rollback'] },
      { q: 'How do you log useful information without leaking personal data?', keywords: ['log', 'level', 'structured', 'personal', 'mask', 'redact', 'request', 'id'] },
      { q: 'When would you choose a monolith over microservices?', keywords: ['monolith', 'team', 'deploy', 'complexity', 'scale', 'boundary', 'simple', 'cost'] },
    ],
  },
};

export function pickQuestions(roleId, n = 5, rand = Math.random) {
  const pool = [...ROLES[roleId].questions];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, n);
}
