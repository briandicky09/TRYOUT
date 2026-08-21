const fs = require('fs');

function replaceFile(path, replacer) {
  let content = fs.readFileSync(path, 'utf8');
  let newContent = replacer(content);
  if (content !== newContent) {
    fs.writeFileSync(path, newContent);
    console.log('Updated ' + path);
  }
}

// 1. Button.tsx
replaceFile('src/components/ui/Button.tsx', (c) => c.replace(
  /import \{ ButtonHTMLAttributes, forwardRef \} from 'react';/,
  "import { forwardRef } from 'react';\nimport type { ButtonHTMLAttributes } from 'react';"
));

// 2. Card.tsx
replaceFile('src/components/ui/Card.tsx', (c) => c.replace(
  /import \{ HTMLAttributes, forwardRef \} from 'react';/,
  "import { forwardRef } from 'react';\nimport type { HTMLAttributes } from 'react';"
));

// 3. GenerateTryout.tsx
replaceFile('src/pages/GenerateTryout.tsx', (c) => {
  let r = c.replace(
    /import \{ generateTWKBlueprint, generateTIUBlueprint, generateTKPBlueprint, Blueprint \} from '\.\.\/services\/blueprint';/,
    "import { generateTWKBlueprint, generateTIUBlueprint, generateTKPBlueprint } from '../services/blueprint';\nimport type { Blueprint } from '../services/blueprint';"
  );
  r = r.replace(
    /import \{ Question \} from '\.\.\/types';/,
    "import type { Question } from '../types';"
  );
  return r;
});

// 4. ai.ts
replaceFile('src/services/ai.ts', (c) => {
  let r = c.replace(
    /import \{ Question \} from '\.\.\/types';/,
    "import type { Question } from '../types';"
  );
  r = r.replace(
    /import \{ Blueprint \} from '\.\/blueprint';/,
    "import type { Blueprint } from './blueprint';"
  );
  return r;
});

// 5. useTryoutStore.ts
replaceFile('src/store/useTryoutStore.ts', (c) => {
  let r = c.replace(
    /import \{ AnswerRecord, Question, TryoutAttempt \} from '\.\.\/types';/,
    "import type { Question, TryoutAttempt } from '../types';"
  );
  r = r.replace(
    /\(set, get\) => \(\{/,
    "(set) => ({"
  );
  return r;
});

// 6. scoring.ts
replaceFile('src/utils/scoring.ts', (c) => {
  let r = c.replace(
    /import \{ AnswerRecord, Question, Category \} from '\.\.\/types';/,
    "import type { AnswerRecord, Question } from '../types';"
  );
  return r;
});

// 7. questionValidator.ts
replaceFile('src/validators/questionValidator.ts', (c) => {
  let r = c.replace(
    /import \{ Question \} from '\.\.\/types';/,
    "import type { Question } from '../types';"
  );
  return r;
});

// Result.tsx
replaceFile('src/pages/Result.tsx', (c) => {
  let r = c.replace(
    /import \{ CheckCircle2, XCircle, Clock, Target, Award, ArrowRight, BarChart2 \} from 'lucide-react';/,
    "import { CheckCircle2, XCircle, Clock, ArrowRight, BarChart2 } from 'lucide-react';"
  );
  r = r.replace(/const accuracy = \(totalCorrect \/ totalQuestions\) \* 100;/g, '');
  return r;
});

// Review.tsx
replaceFile('src/pages/Review.tsx', (c) => {
  let r = c.replace(
    /attempt\.questions\.map\(\(q, idx\) => \(/g,
    "attempt.questions.map((q) => ("
  );
  return r;
});

// Tryout.tsx
replaceFile('src/pages/Tryout.tsx', (c) => {
  let r = c.replace(
    /import \{ useEffect, useState \} from 'react';/,
    "import { useState } from 'react';"
  );
  r = r.replace(
    /import \{ Clock, ChevronLeft, ChevronRight, Flag, AlertCircle \} from 'lucide-react';/,
    "import { Clock, ChevronLeft, ChevronRight, Flag } from 'lucide-react';"
  );
  return r;
});

