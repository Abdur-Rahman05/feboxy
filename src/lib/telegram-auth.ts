import crypto from 'crypto';

export function verifyTelegramInitData(initData: string, botToken: string) {
  if (!initData || !botToken) return { isValid: false, user: null };
  const urlParams = new URLSearchParams(initData);
  const hash = urlParams.get('hash');
  urlParams.delete('hash');
  if (!hash) return { isValid: false, user: null };

  const params: string[] = [];
  Array.from(urlParams.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([key, val]) => params.push(`${key}=${val}`));

  const dataCheckString = params.join('\n');
  const secretKey = crypto.createHmac('sha256', 'WebAppData').update(botToken).digest();
  const calculatedHash = crypto.createHmac('sha256', secretKey).update(dataCheckString).digest('hex');

  const isValid = crypto.timingSafeEqual(Buffer.from(calculatedHash, 'hex'), Buffer.from(hash, 'hex'));
  const user = urlParams.get('user') ? JSON.parse(urlParams.get('user')!) : null;

  return { isValid, user };
}
