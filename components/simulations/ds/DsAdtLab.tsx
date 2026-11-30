'use client';

import React, { useState } from 'react';
import { TopicLabProps } from '@/content/types';

const ADT_EXAMPLES = [
  {
    name: 'Nat_Number (자연수 ADT)',
    objects: '0에서 시작하여 INT_MAX까지의 순서화된 정수의 부분 집합',
    ops: [
      'zero() ::= 0을 반환',
      'is_zero(x) ::= if (x == 0) return TRUE else return FALSE',
      'add(x, y) ::= if ((x + y) <= INT_MAX) return x + y else return INT_MAX',
      'equal(x, y) ::= if (x == y) return TRUE else return FALSE',
      'successor(x) ::= if (x == INT_MAX) return x else return x + 1',
      'sub(x, y) ::= if (x < y) return 0 else return x - y',
    ],
    note: '자연수 ADT에서 뺄셈(sub)은 음수가 없으므로 x < y일 때 0을 반환하도록 정의합니다.',
  },
  {
    name: 'List (리스트 ADT)',
    objects: 'n개의 element형으로 구성된 순서 있는 모임 (e₀, e₁, ..., eₙ₋₁)',
    ops: [
      'insert(list, pos, item) ::= pos 위치에 요소 item을 추가',
      'delete(list, pos) ::= pos 위치의 요소를 제거하고 반환',
      'get_entry(list, pos) ::= pos 위치의 요소를 반환 (삭제 X)',
      'get_length(list) ::= 리스트의 현재 원소 개수 반환',
      'is_empty(list) / is_full(list) ::= 공백 및 포화 상태 검사',
    ],
    note: 'ADT는 "무엇(What)"을 하는지만 명세하며, 내부를 배열로 구현할지 연결 리스트로 구현할지("How")는 감춥니다(정보 은닉).',
  },
  {
    name: 'Stack (스택 ADT)',
    objects: '0개 이상의 원소를 가지는 유한 선형 리스트 (후입선출 LIFO)',
    ops: [
      'create(max_size) ::= 최대 크기가 max_size인 공백 스택 생성',
      'push(s, item) ::= 스택의 맨 위(top)에 item 추가',
      'pop(s) ::= 스택의 맨 위 원소를 제거해서 반환',
      'peek(s) ::= 스택의 맨 위 원소를 제거하지 않고 반환',
      'is_empty(s) / is_full(s) ::= 공백 및 포화 여부 반환',
    ],
    note: '배열로 구현하든 연결 리스트로 구현하든 외부에서 호출하는 push/pop 인터페이스는 동일합니다.',
  },
];

export default function DsAdtLab({}: TopicLabProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = ADT_EXAMPLES[selectedIdx];

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
        <span className="text-xs font-mono font-bold text-[#111111]">
          ADT SPECIFICATION INSPECTOR // 추상 데이터 타입 명세 구조
        </span>
        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
          {ADT_EXAMPLES.map((item, idx) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`px-2.5 py-1 border ${
                selectedIdx === idx
                  ? 'border-[#111111] bg-[#111111] text-white font-bold'
                  : 'border-black/20 bg-white hover:border-black'
              }`}
            >
              {item.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="border border-black/15 bg-[#FAFAFA] p-4 space-y-3 font-mono text-xs">
        <div className="font-bold text-sm text-[#111111]">ADT {current.name}</div>
        <div className="border-t border-black/10 pt-2">
          <div className="text-[11px] text-neutral-500 mb-1">객체 (Objects):</div>
          <div className="text-neutral-900 font-sans text-xs">{current.objects}</div>
        </div>
        <div className="border-t border-black/10 pt-2">
          <div className="text-[11px] text-neutral-500 mb-1">연산 (Operations):</div>
          <ul className="space-y-1 text-blue-900">
            {current.ops.map((op) => (
              <li key={op}>• {op}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="p-2.5 bg-blue-50/40 border border-blue-200 text-xs text-neutral-700 break-keep">
        <strong>핵심 포인트:</strong> {current.note}
      </div>
    </div>
  );
}