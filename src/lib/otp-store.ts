const OTP_TTL_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const MAX_KEYS = 10_000;

type ChallengeRecord = {
  exp: number;
  attempts: number;
  consumed: boolean;
  delivered: boolean;
};

const challenges = new Map<string, ChallengeRecord>();

function evict(now = Date.now()) {
  for (const [nonce, record] of challenges) {
    if (record.exp <= now) challenges.delete(nonce);
  }
  if (challenges.size <= MAX_KEYS) return;
  const overflow = challenges.size - MAX_KEYS;
  let removed = 0;
  for (const nonce of challenges.keys()) {
    challenges.delete(nonce);
    removed += 1;
    if (removed >= overflow) break;
  }
}

export function otpAttemptCap() {
  return MAX_ATTEMPTS;
}

export function registerChallenge(nonce: string, exp: number) {
  evict();
  challenges.set(nonce, { exp, attempts: 0, consumed: false, delivered: false });
}

export function challengeRecord(nonce: string) {
  evict();
  const record = challenges.get(nonce);
  if (!record) return null;
  if (record.exp <= Date.now()) {
    challenges.delete(nonce);
    return null;
  }
  return record;
}

export function recordFailedAttempt(nonce: string, exp: number) {
  evict();
  const current = challenges.get(nonce) ?? { exp, attempts: 0, consumed: false, delivered: false };
  if (current.consumed || current.delivered) return "consumed" as const;
  current.attempts += 1;
  current.exp = Math.max(current.exp, exp, Date.now() + 1);
  if (current.attempts >= MAX_ATTEMPTS) {
    current.consumed = true;
    challenges.set(nonce, current);
    return "locked" as const;
  }
  challenges.set(nonce, current);
  return "retry" as const;
}

export function consumeChallenge(nonce: string, exp: number) {
  evict();
  const current = challenges.get(nonce);
  if (current?.delivered) return "delivered" as const;
  if (current?.consumed) return "consumed" as const;
  if (current && current.attempts >= MAX_ATTEMPTS) {
    current.consumed = true;
    challenges.set(nonce, current);
    return "locked" as const;
  }
  challenges.set(nonce, {
    exp: Math.max(current?.exp ?? 0, exp, Date.now() + OTP_TTL_MS),
    attempts: current?.attempts ?? 0,
    consumed: true,
    delivered: false,
  });
  return "ok" as const;
}

export function markDelivered(nonce: string, exp: number) {
  evict();
  challenges.set(nonce, {
    exp: Math.max(exp, Date.now() + 60_000),
    attempts: challenges.get(nonce)?.attempts ?? 0,
    consumed: true,
    delivered: true,
  });
}

export function releaseFailedConsume(nonce: string) {
  const current = challenges.get(nonce);
  if (!current || current.delivered) return;
  current.consumed = false;
  challenges.set(nonce, current);
}
