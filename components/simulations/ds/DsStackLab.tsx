'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

function precedence(op: string): number {
  if (op === '+' || op === '-') return 1;
  if (op === '*' || op === '/') return 2;
  return 0;
}

interface TraceRow {
  token: string;
  stack: string[];
  output: string;
  action: string;
}

function traceInfixToPostfix(expr: string): TraceRow[] {
  const stack: string[] = [];
  let output = '';
  const rows: TraceRow[] = [];
  const tokens = expr.replace(/\s+/g, '').split('');

  for (const ch of tokens) {
    if (/[A-Za-z0-9]/.test(ch)) {
      output += ch;
      rows.push({ token: ch, stack: [...stack], output, action: '피연산자 → 출력에 바로 추가' });
    } else if (ch === '(') {
      stack.push(ch);
      rows.push({ token: ch, stack: [...stack], output, action: '여는 괄호 → 스택에 Push' });
    } else if (ch === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        output += stack.pop();
      }
      stack.pop();
      rows.push({ token: ch, stack: [...stack], output, action: "'(' 만날 때까지 Pop 후 '(' 폐기" });
    } else if ('+-*/'.includes(ch)) {
      while (
        stack.length &&
        stack[stack.length - 1] !== '(' &&
        precedence(stack[stack.length - 1]) >= precedence(ch)
      ) {
        output += stack.pop();
      }
      stack.push(ch);
      rows.push({
        token: ch,
        stack: [...stack],
        output,
        action: `우선순위 ≥ '${ch}' 연산자 Pop 후 '${ch}' Push`,
      });
    }
  }

  while (stack.length) {
    output += stack.pop();
  }
  rows.push({ token: 'END', stack: [], output, action: '스택 잔여 연산자 모두 Pop 완료' });
  return rows;
}

export default function DsStackLab({}: TopicLabProps) {
  const [expr, setExpr] = useState('A+B*(C-D)/E');
  const trace = traceInfixToPostfix(expr);
  const finalPostfix = trace[trace.length - 1]?.output ?? '';

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="font-bold">INFIX:</span>
          <input
            type="text"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            className="px-2.5 py-1 border border-black/25 w-48 focus:outline-none focus:border-black"
          />
        </div>

        <div className="flex items-center gap-1.5 text-[11px] font-mono">
          {['A+B*(C-D)/E', '(A+B)*(C-D)', 'A*B+C*D'].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setExpr(preset)}
              className="px-2 py-1 border border-black/15 bg-neutral-50 hover:border-black"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="p-2.5 bg-blue-50/50 border border-blue-200 font-mono text-xs flex items-center justify-between">
        <span className="text-neutral-600">POSTFIX 결과:</span>
        <span className="font-bold text-sm text-blue-900">{finalPostfix}</span>
      </div>

      <div className="overflow-x-auto border border-black/10">
        <table className="w-full text-xs font-mono text-left border-collapse">
          <thead className="bg-neutral-100 border-b border-black/15">
            <tr>
              <th className="p-2">토큰</th>
              <th className="p-2">연산자 스택 (Bottom → Top)</th>
              <th className="p-2">후위 출력 버퍼</th>
              <th className="p-2">수행 동작</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/10">
            {trace.map((row, i) => (
              <tr key={i} className="hover:bg-neutral-50">
                <td className="p-2 font-bold text-[#111111]">{row.token}</td>
                <td className="p-2 text-blue-700">[{row.stack.join(' ')}]</td>
                <td className="p-2 font-semibold">{row.output}</td>
                <td className="p-2 text-neutral-600 font-sans">{row.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}