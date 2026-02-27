// Função para decodificar JWT e retornar payload
export function decodeJwt(token: string): any {
  try {
    const payload = token.split('.')[1];
    if (!payload) return null;
    const decoded = atob(payload);
    if (!decoded || decoded.trim() === '') return null;
    return JSON.parse(decoded);
  } catch {
    return null;
  }
}

// Função para verificar se o JWT está expirado
export function isJwtExpired(token: string): boolean {
  const payload = decodeJwt(token);
  if (!payload || !payload.exp) return true;
  const now = Math.floor(Date.now() / 1000);
  return payload.exp < now;
}
