import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const directory = 'src/content/case-studies';
const required = [
  'Background｜背景',
  'Problem & Requirements｜問題與需求',
  'System Design｜系統設計',
  'Verification & Limitations｜驗證與限制',
  'Next Steps｜後續研究',
];
const files = readdirSync(directory).filter((name) => name.endsWith('.md') && !name.startsWith('_'));
if (files.length === 0) throw new Error('找不到專案案例 Markdown 檔案。');
for (const file of files) {
  const content = readFileSync(join(directory, file), 'utf8');
  const headings = [...content.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  if (JSON.stringify(headings) !== JSON.stringify(required)) {
    throw new Error(`${file}: 案例標題需依照範本的五個段落與順序填寫。`);
  }
}
console.log(`已檢查 ${files.length} 份案例的段落格式。`);
