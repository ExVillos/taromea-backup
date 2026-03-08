const COMMON_PASSWORDS = [
  'password', 'qwerty', 'abc123', 'monkey', 'master', 'dragon', 'login',
  'princess', 'football', 'shadow', 'sunshine', 'trustno1', 'iloveyou',
  'batman', 'admin', 'letmein', 'welcome', 'hello', 'charlie', 'donald',
  'password1', 'qwerty123', 'admin123', 'root', 'toor', 'pass', 'test',
  'guest', 'access', 'love', 'god', 'secret', 'sex', 'money',
];

const SEQUENCES = [
  'abcdefghijklmnopqrstuvwxyz',
  'qwertyuiop', 'asdfghjkl', 'zxcvbnm',
  '0123456789',
  '9876543210',
  'zyxwvutsrqponmlkjihgfedcba',
];

function hasSequence(pw: string, minLen = 4): boolean {
  const lower = pw.toLowerCase();
  for (const seq of SEQUENCES) {
    for (let i = 0; i <= seq.length - minLen; i++) {
      if (lower.includes(seq.substring(i, i + minLen))) return true;
    }
  }
  return false;
}

function hasRepeatingChars(pw: string, minRepeat = 3): boolean {
  for (let i = 0; i <= pw.length - minRepeat; i++) {
    if (pw.substring(i, i + minRepeat) === pw[i].repeat(minRepeat)) return true;
  }
  return false;
}

export function calculatePasswordStrength(password: string): number {
  if (password.length === 0) return 0;

  let score = 0;

  // 1. Length (0-30)
  const len = password.length;
  if (len >= 16) score += 30;
  else if (len >= 14) score += 25;
  else if (len >= 12) score += 20;
  else if (len >= 10) score += 15;
  else if (len >= 8) score += 10;
  else if (len >= 6) score += 5;

  // 2. Character diversity (0-25)
  if (/[a-z]/.test(password)) score += 5;
  if (/[A-Z]/.test(password)) score += 5;
  if (/[0-9]/.test(password)) score += 5;
  if (/[!@#$%^&*(),.?":{}|<>~`\-_=+\[\]\\;'/]/.test(password)) score += 10;

  // 3. Uniqueness (0-25)
  const uniqueChars = new Set(password).size;
  const uniqueRatio = uniqueChars / password.length;
  score += Math.round(uniqueRatio * 25);

  // 4. Pattern penalties (start at 20, subtract)
  let patternScore = 20;
  const lower = password.toLowerCase();

  if (COMMON_PASSWORDS.some(cp => lower.includes(cp))) patternScore -= 15;
  if (hasSequence(password)) patternScore -= 10;
  if (hasRepeatingChars(password)) patternScore -= 10;

  score += Math.max(0, patternScore);

  return Math.min(100, Math.max(0, score));
}

export const STRENGTH_THRESHOLDS = {
  WEAK: 40,
  MEDIUM: 70,
} as const;

export function getStrengthLevel(score: number): 'weak' | 'medium' | 'strong' {
  if (score < STRENGTH_THRESHOLDS.WEAK) return 'weak';
  if (score < STRENGTH_THRESHOLDS.MEDIUM) return 'medium';
  return 'strong';
}
