function calculateWaitHours(plan) {
  const p = (plan || '').toLowerCase();
  if (p === 'базовый') return 72;
  if (p === 'плюс') return 24;
  throw new Error(`Unknown plan: ${plan}`);
}
module.exports = { calculateWaitHours };
