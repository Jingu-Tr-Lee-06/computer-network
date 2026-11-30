'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

export default function DsBracketStackLab({}: TopicLabProps) {
  const [expr, setExpr] = useState('{ A[(i+1)] = 0; }');

  const checkBrackets = (str: string) => {
    const stack: { ch: string; idx: number }[] = [];
    const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };

    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === '(' || ch === '[' || ch === '{') {
        stack.push({ ch, idx: i });
      } else if (ch === ')' || ch === ']' || ch === '}') {
        if (stack.length === 0) {
          return {
            ok: false,
            reason: `조건 2 위반 (인덱스 ${i}): 닫는 괄호 '${ch}'에 대응하는 여는 괄호가 스택에 없음 (언더플로)`,
            remain: stack,
          };
        }
        const top = stack.pop()!;
        if (top.ch !== pairs[ch]) {
          return {
            ok: false,
            reason: `조건 3 위반 (인덱스 ${i}): 스택 top '${top.ch}'와 닫는 괄호 '${ch}'의 짝이 불일치`,
            remain: stack,
          };
        }
      }
    }

    if (stack.length > 0) {
      return {
        ok: false,
        reason: `조건 1 위반: 수식 종료 후에도 스택에 여는 괄호 '${stack.map((s) => s.ch).join(', ')}'가 남아 있음`,
        remain: stack,
      };
    }

    return {
      ok: true,
      reason: '검사 통과: 3가지 괄호 조건을 모두 만족하는 올바른 수식입니다.',
      remain: [],
    };
  };

  const result = checkBrackets(expr);

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold">수식 입력:</span>
          <input
            type="text"
            value={expr}
            onChange={(e) => setExpr(e.target.value)}
            className="px-2.5 py-1 border border-black/25 w-52 focus:outline-none focus:border-black"
          />
        </div>

        <div className="flex flex-wrap gap-1.5 text-[11px]">
          {[
            '{ A[(i+1)] = 0; }',
            '((a + b) * c',
            'a + b) * c',
            '[(a + b)]}',
            '{ (a + b] }',
          ].map((preset) => (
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

      <div
        className={`p-3 border text-xs font-mono ${
          result.ok
            ? 'border-emerald-300 bg-emerald-50/40 text-emerald-900'
            : 'border-rose-300 bg-rose-50/40 text-rose-900'
        }`}
      >
        <div className="font-bold mb-1">
          {result.ok ? 'VALID EXPRESSION (성공)' : 'SYNTAX ERROR (괄호 오류 검출)'}
        </div>
        <div>{result.reason}</div>
      </div>
    </div>
  );
}