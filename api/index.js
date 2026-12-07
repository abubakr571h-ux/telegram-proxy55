export default async function handler(request) {
  try {
    // В Vercel request.url содержит только путь, поэтому собираем полный URL вручную
    const host = request.headers.get('host') || 'localhost';
    const url = new URL(request.url, `https://${host}`);
    
    // Извлекаем параметр path (то, что мы хотим перенаправить в Telegram)
    const telegramPath = url.searchParams.get('path');
    
    if (!telegramPath) {
      return new Response('Missing "path" parameter', { status: 400 });
    }
    
    const telegramUrl = `https://api.telegram.org${telegramPath}`;
    
    const response = await fetch(telegramUrl, {
      method: request.method,
      headers: request.headers,
      body: request.method !== "GET" ? request.body : undefined,
    });
    
    return response;
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
