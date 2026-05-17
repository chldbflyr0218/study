import { NextResponse } from "next/server";
import type { GradeProfile } from "@/types/admission";

const geminiModel = process.env.GEMINI_MODEL ?? "gemini-1.5-flash";

function createPrompt(profile: GradeProfile) {
  return `
너는 대한민국 고등학생을 위한 학습 코치다.
아래 학생의 2022 개정 5등급제 성적, 모의고사 등급, 선택 과목 성취도, 목표 등급, 취약 유형을 바탕으로 구체적인 공부 계획을 작성해라.

요구사항:
- 한국어로 작성
- 대학 추천이나 합격 가능성 예측 금지
- 과목별 현재 상태 진단
- 국어/수학/영어 공통과목 공부법
- 모의고사 국어/수학/영어/한국사/탐구 공부법
- 선택 과목 성취도별 공부법과 수행평가/세특 연결 조언
- 오늘 할 일 5개
- 이번 주 루틴
- 너무 추상적인 조언 금지. 학생이 바로 따라 할 수 있게 구체적으로 작성

학생 데이터:
${JSON.stringify(profile, null, 2)}
`;
}

export async function POST(request: Request) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY 환경변수가 설정되지 않았습니다." },
      { status: 500 },
    );
  }

  try {
    const { profile } = (await request.json()) as { profile?: GradeProfile };

    if (!profile) {
      return NextResponse.json({ error: "성적 데이터가 없습니다." }, { status: 400 });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: createPrompt(profile) }],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            topP: 0.9,
            maxOutputTokens: 1800,
          },
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.error?.message ?? "Gemini 분석 요청에 실패했습니다." },
        { status: response.status },
      );
    }

    const summary =
      data.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text)
        .filter(Boolean)
        .join("\n") ?? "";

    if (!summary) {
      return NextResponse.json(
        { error: "Gemini 응답에서 분석 내용을 찾지 못했습니다." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      summary,
      model: geminiModel,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다." },
      { status: 500 },
    );
  }
}
