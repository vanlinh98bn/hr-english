var e=e=>[`Target role: ${e.targetRole}`,...e.experiences.map(e=>`- ${e.role}, ${e.company} (${e.size}), ${e.period}: ${e.duties.join(`; `)}`),`Skills: ${e.skills.join(`, `)}`,`Software: ${e.software.join(`, `)}`].join(`
`);function t(t,n,r){return`You are a strict but kind HR interviewer at an international company. My English level is elementary. Explain in Vietnamese, but write corrected sentences in simple English.

Facts from my CV (do not add any experience that is not here):
${e(r)}

Interview question: ${t.en}
My answer: """${n}"""

Please:
1. Score the answer from 1 to 5 for relevance, clarity, grammar and evidence, with a short reason for each.
2. Correct my grammar sentence by sentence.
3. Suggest 3 more professional words or phrases.
4. Rewrite my answer in 4-6 short sentences that I can say aloud, using only the facts above.
5. Ask me ONE realistic follow-up question and wait for my reply.`}function n(t,n,r){return`You are my English tutor for Human Resources. My level is elementary. Explain in Vietnamese, keep English examples short, and correct my mistakes kindly.

My background:
${e(r)}

Task: ${t}
${n?`My message: """${n}"""`:`Start with one short question for me, then wait for my reply.`}`}export{n,t};