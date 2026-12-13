// Converts the hand-written content of the original app (../js/du-lieu/*.js)
// into typed JSON for the React app. Re-run after editing the legacy files:
//   npm run content
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const sourceDir = path.join(root, '../../js/du-lieu')
const outDir = path.join(root, '../src/data/generated')

const sandbox = {}
sandbox.window = sandbox
vm.createContext(sandbox)
const files = [
  'bai-giai-doan-1', 'bai-giai-doan-2', 'bai-giai-doan-3',
  'bo-sung-giai-doan-1', 'bo-sung-giai-doan-2', 'bo-sung-giai-doan-3',
  'giao-tiep-1', 'giao-tiep-2', 'ngu-phap', 'phong-van', 'phong-van-2',
  'mau-van-ban', 'email-1', 'email-2', 'email-3', 'doc-hieu-1', 'doc-hieu-2',
]
for (const file of files) {
  vm.runInContext(fs.readFileSync(path.join(sourceDir, `${file}.js`), 'utf8'), sandbox, file)
}

// Address the learner by name only (the legacy text mixed titles such as "Ms. Linh").
const neutral = (text) => text.replace(/\b(Ms|Mr|Mrs)\.? Linh\b/g, 'Linh').replace(/(Chị|Anh) Linh thân mến/g, 'Linh thân mến').replace(/(chị|anh|Chị|Anh) Linh\b/g, 'Linh')
const clean = (value) => {
  if (typeof value === 'string') return neutral(value)
  if (Array.isArray(value)) return value.map(clean)
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, clean(v)]))
  return value
}
const pair = ([en, vi]) => ({ en, vi })
const quiz = (q) => ({ prompt: q.de, options: q.pa, answer: q.dung, explainVi: q.giai ?? '' })

const lessons = [...sandbox.BAI]
  .sort((a, b) => (a.id < b.id ? -1 : 1))
  .map((b) => {
    const extra = sandbox.BO_SUNG?.[b.id] ?? {}
    const dialogues = [...(Array.isArray(b.hoiThoai) ? b.hoiThoai : [b.hoiThoai]), ...(extra.hoiThoai ?? [])]
    return {
      id: b.id,
      title: b.ten,
      titleVi: b.tenVi,
      goalVi: b.mucTieu,
      vocabulary: [...b.tu, ...(extra.tu ?? [])].map(([en, vi, example]) => ({ en, vi, example: example ?? '' })),
      sentences: [...b.cau, ...(extra.cau ?? [])].map(([en, vi]) => ({ en: en.replace(/[[\]]/g, ''), vi })),
      dialogues: dialogues.map((d) => ({
        contextVi: d.boiCanh,
        lines: d.loi.map(([speaker, en, vi]) => ({ speaker, en, vi })),
      })),
      notesVi: b.ghiChu ?? [],
      writing: b.viet ? { promptVi: b.viet.de, sample: b.viet.mau } : null,
    }
  })

const grammar = sandbox.NGU_PHAP.map((g) => ({
  id: g.id,
  title: g.ten,
  titleVi: g.tenVi,
  whenVi: g.dungKhi,
  formulas: g.congThuc,
  examples: g.viDu.map(pair),
  mistakes: g.loiSai.map(([wrong, right, whyVi]) => ({ wrong, right, whyVi: whyVi ?? '' })),
  exercises: g.baiTap.map((x) =>
    x.loai === 'sap'
      ? { type: 'order', sentence: x.cau, vi: x.vi }
      : { type: 'choice', prompt: x.loai === 'dung' ? 'Câu nào đúng?' : x.de, options: x.pa, answer: x.dung, explainVi: x.giai ?? '' },
  ),
  speaking: g.noi.map(([promptVi, sample]) => ({ promptVi, sample })),
}))

const groupIds = { chung: 'general', 'kinh-nghiem': 'experience', 'chuyen-mon': 'technical', 'tinh-huong': 'situational', 'ket-thuc': 'closing', 'hoi-lai': 'ask-back' }
const questions = [...sandbox.PHONG_VAN]
  .sort((a, b) => (a.id < b.id ? -1 : 1))
  .map((q) => ({
    id: q.id,
    group: groupIds[q.nhom],
    en: q.hoi,
    vi: q.hoiVi,
    sample: q.tra,
    sampleVi: q.traVi,
    keyPoints: q.tuKhoa.map((k) => k.split('|').join(' / ')),
    tipVi: q.meo,
    // Anything that tells a story or names an employer must be checked against the real CV.
    needsCheck: Boolean(q.suaLai) || q.nhom === 'kinh-nghiem' || /Dreamtech|Ngan Son|Seagull|Vinatrain/.test(q.tra),
  }))

const emails = sandbox.EMAIL.map((e) => ({
  id: e.id,
  group: e.nhom,
  titleVi: e.tenVi,
  incoming: { from: e.den.tu, subject: e.den.tieuDe, body: e.den.noiDung, bodyVi: e.den.dich },
  questions: e.hoi.map(quiz),
  phrases: e.cum.map(pair),
  tipsVi: e.meo,
  taskVi: e.yeuCau,
  checklist: e.y.map(([label]) => label),
  sample: e.mau,
}))

const readings = sandbox.DOC_HIEU.map((d) => ({
  id: d.id,
  group: d.nhom,
  titleVi: d.tenVi,
  docType: d.loai,
  title: d.tieuDe,
  vocabulary: d.tu.map(pair),
  blocks: d.doan.map((p) =>
    Array.isArray(p)
      ? { type: 'text', en: p[0], vi: p[1] }
      : { type: 'table', rows: p.bang.map(([en, vi, value]) => ({ en, vi, value: String(value) })) },
  ),
  questions: d.hoi.map(quiz),
  tipsVi: d.meo,
}))

const templates = sandbox.MAU_VAN_BAN.map((m) => ({
  id: m.id,
  group: m.nhom,
  title: m.ten,
  titleVi: m.tenVi,
  fields: m.truong.map(([key, label, placeholder]) => ({ key, label, placeholder: key === 'sdt' ? '09xx xxx xxx' : (placeholder ?? '') })),
  body: m.noiDung,
}))

fs.mkdirSync(outDir, { recursive: true })
for (const [name, data] of Object.entries({ lessons, grammar, questions, emails, readings, templates })) {
  fs.writeFileSync(path.join(outDir, `${name}.json`), JSON.stringify(clean(data)))
  console.log(`${name}: ${data.length}`)
}
