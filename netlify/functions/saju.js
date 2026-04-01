export default async (req, context) => {
  // POST 요청만 허용
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  // Netlify 환경변수에서 API 키 가져오기 (절대 클라이언트에 노출 안 됨)
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({ error: "API 키가 서버에 설정되지 않았습니다." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response(
      JSON.stringify({ error: "잘못된 요청입니다." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  // Anthropic API 호출 (스트리밍)
  const anthropicRes = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      stream: true,
      messages: body.messages,
    }),
  });

  if (!anthropicRes.ok) {
    const err = await anthropicRes.text();
    return new Response(
      JSON.stringify({ error: `Anthropic 오류: ${anthropicRes.status}`, detail: err }),
      { status: anthropicRes.status, headers: { "Content-Type": "application/json" } }
    );
  }

  // 스트림을 그대로 클라이언트에 전달
  return new Response(anthropicRes.body, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Access-Control-Allow-Origin": "*",
    },
  });
};

export const config = {
  path: "/api/saju",
};
