import type { InterviewQuestion } from '@/types/content'
import type { CareerProfile } from '@/types/learning'

const profileFacts = (profile: CareerProfile) =>
  [
    `Target role: ${profile.targetRole}`,
    ...profile.experiences.map((x) => `- ${x.role}, ${x.company} (${x.size}), ${x.period}: ${x.duties.join('; ')}`),
    `Skills: ${profile.skills.join(', ')}`,
    `Software: ${profile.software.join(', ')}`,
  ].join('\n')

/** Text the learner can paste into any AI chat they already use. Contains no contact details. */
export function interviewFeedbackPrompt(question: InterviewQuestion, answer: string, profile: CareerProfile): string {
  return `You are a strict but kind HR interviewer at an international company. My English level is elementary. Explain in Vietnamese, but write corrected sentences in simple English.

Facts from my CV (do not add any experience that is not here):
${profileFacts(profile)}

Interview question: ${question.en}
My answer: """${answer}"""

Please:
1. Score the answer from 1 to 5 for relevance, clarity, grammar and evidence, with a short reason for each.
2. Correct my grammar sentence by sentence.
3. Suggest 3 more professional words or phrases.
4. Rewrite my answer in 4-6 short sentences that I can say aloud, using only the facts above.
5. Ask me ONE realistic follow-up question and wait for my reply.`
}

export function tutorPrompt(task: string, message: string, profile: CareerProfile): string {
  return `You are my English tutor for Human Resources. My level is elementary. Explain in Vietnamese, keep English examples short, and correct my mistakes kindly.

My background:
${profileFacts(profile)}

Task: ${task}
${message ? `My message: """${message}"""` : 'Start with one short question for me, then wait for my reply.'}`
}
