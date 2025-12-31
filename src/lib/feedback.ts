// AI 피드백 목업 (실제 구현 시 OpenAI API 연동)
export const PERSONA_FEEDBACKS = {
  1: {
    correct: [
      "와, 정말 잘했어요! 🌟 {letter} 알파벳을 완벽하게 맞췄네요!",
      "대단해요! 👏 {letter}를 정확하게 찾았어요. 너무 자랑스러워요!",
      "훌륭해요! ⭐ {letter} 정답이에요! 정말 똑똒하네요!",
    ],
    incorrect: [
      "괜찮아요, 다시 한번 해볼까요? 💪 천천히 살펴보면 찾을 수 있어요!",
      "아깝네요! 하지만 걱정마세요. 한번 더 시도해봐요! 🌈",
      "조금만 더 생각해볼까요? 분명 할 수 있어요! 💝",
    ],
    complete: "정말 대단해요! 🎉 모든 알파벳을 완벽하게 맞췄어요! 선생님이 너무 자랑스러워요. 다음에도 이렇게 잘 할 수 있을 거예요!",
  },
  2: {
    correct: [
      "우와! {letter} 찾았다! 🎮 넌 진짜 알파벳 탐정이야!",
      "빙고! {letter} 정답! 🎯 완전 멋지다~",
      "예스! {letter} 맞췄어! 🎪 이거 완전 재밌지 않아?",
    ],
    incorrect: [
      "앗! 이건 아니야~ 🎈 다시 찾아보자! 숨어있는 정답을 찾아봐!",
      "오호~ 가까웠어! 🎭 다른 걸로 한번 더 도전해봐!",
      "에이~ 아깝다! 🎠 다시 한번 해보면 분명 찾을 수 있어!",
    ],
    complete: "와아아! 🎉🎊 전부 다 맞췄어! 넌 진짜 알파벳 마스터야! 완전 멋있다! 다음 스테이지에서도 이렇게 신나게 해보자!",
  },
  3: {
    correct: [
      "정확해요. {letter}가 맞습니다. 📝 잘 기억해두세요.",
      "좋아요, {letter} 정답이에요. 📖 이 알파벳의 발음은 이렇게 해요.",
      "맞았어요. {letter}에요. 📚 알파벳을 잘 구분하고 있네요.",
    ],
    incorrect: [
      "다시 확인해볼까요? 🔍 알파벳의 모양을 잘 살펴보세요.",
      "조금 다른 것 같아요. 📋 천천히 비교해보면 차이를 찾을 수 있어요.",
      "한번 더 생각해봐요. 📐 각 알파벳의 특징을 기억해보세요.",
    ],
    complete: "모든 문제를 완료했어요. 📊 총 {correct}개를 맞췄고, {attempts}번 시도했네요. 알파벳 학습이 잘 진행되고 있어요. 계속 이렇게 꾸준히 연습하면 더 잘할 수 있을 거예요.",
  },
  4: {
    correct: [
      "파이팅! {letter} 대성공! 💪🔥 넌 할 수 있어!",
      "가자가자! {letter} 완벽해! 🏆 최고야!",
      "우리의 챔피언! {letter} 정답! 🥇 계속 달려보자!",
    ],
    incorrect: [
      "괜찮아! 💪 다시 한번! 넌 분명 해낼 수 있어!",
      "포기하지마! 🔥 한번 더 도전! 응원할게!",
      "화이팅! 🎯 다시 시도해봐! 믿고 있어!",
    ],
    complete: "우와아아! 🏆🔥💪 완벽한 승리야! 모든 알파벳을 정복했어! 넌 진정한 챔피언이야! 앞으로도 이 기세로 쭉쭉 나가자!",
  },
  5: {
    correct: [
      "{letter}, 잘 찾았구나. 🦉 이 알파벳은 많은 단어의 시작이 된단다.",
      "그래, {letter}가 맞아. 🌙 알파벳을 알면 세상이 더 넓어진단다.",
      "훌륭해, {letter}야. ✨ 하나씩 배워가는 기쁨을 느껴보렴.",
    ],
    incorrect: [
      "천천히 생각해보렴. 🌿 서두르지 않아도 괜찮아.",
      "다시 살펴보자꾸나. 🍃 실수는 배움의 일부란다.",
      "괜찮아, 한번 더 해보렴. 🌳 모든 것은 연습을 통해 나아진단다.",
    ],
    complete: "참 잘했구나. 🦉✨ 오늘 배운 것들이 너의 지식이 되었어. 알파벳은 언어의 기초이자 세상을 이해하는 첫 걸음이란다. 앞으로도 꾸준히 배워나가길 바라.",
  },
};

export function getFeedback(stageId: number, isCorrect: boolean, letter?: string): string {
  const stageFeedback = PERSONA_FEEDBACKS[stageId as keyof typeof PERSONA_FEEDBACKS];
  if (!stageFeedback) return isCorrect ? "잘했어요!" : "다시 시도해보세요!";
  
  const feedbackArray = isCorrect ? stageFeedback.correct : stageFeedback.incorrect;
  const randomIndex = Math.floor(Math.random() * feedbackArray.length);
  let feedback = feedbackArray[randomIndex];
  
  if (letter) {
    feedback = feedback.replace('{letter}', letter);
  }
  
  return feedback;
}

export function getCompleteFeedback(stageId: number, correct: number, attempts: number): string {
  const stageFeedback = PERSONA_FEEDBACKS[stageId as keyof typeof PERSONA_FEEDBACKS];
  if (!stageFeedback) return "게임을 완료했어요!";
  
  let feedback = stageFeedback.complete;
  feedback = feedback.replace('{correct}', correct.toString());
  feedback = feedback.replace('{attempts}', attempts.toString());
  
  return feedback;
}

// OpenAI API 연동 준비 (실제 구현 시 사용)
export async function getAIFeedback(
  stageId: number,
  isCorrect: boolean,
  letter: string,
  persona: string
): Promise<string> {
  // MVP에서는 목업 데이터 사용
  // 실제 구현 시 아래 코드 활성화
  /*
  const response = await fetch('/api/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      stageId,
      isCorrect,
      letter,
      persona,
    }),
  });
  const data = await response.json();
  return data.feedback;
  */
  
  return getFeedback(stageId, isCorrect, letter);
}
