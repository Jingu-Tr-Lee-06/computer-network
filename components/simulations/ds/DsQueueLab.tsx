'use client';

import React, { useState } from 'react';
import { Plus, Minus, RotateCcw } from 'lucide-react';
import { TopicLabProps } from '@/content/types';

export default function DsQueueLab({}: TopicLabProps) {
  const SIZE = 6;
  const [buf, setBuf] = useState<(string | null)[]>([null, 'A', 'B', 'C', null, null]);
  const [front, setFront] = useState(0);
  const [rear, setRear] = useState(3);
  const [nextCharCode, setNextCharCode] = useState(68);
  const [msg, setMsg] = useState('초기 상태: front=0, rear=3 (원소 3개 적재)');

  const isEmpty = front === rear;
  const isFull = (rear + 1) % SIZE === front;

  const handleEnqueue = () => {
    if (isFull) {
      setMsg('OVERFLOW: (rear + 1) % 6 == front 이므로 포화 상태입니다!');
      return;
    }
    const nextRear = (rear + 1) % SIZE;
    const val = String.fromCharCode(nextCharCode);
    const nextBuf = [...buf];
    nextBuf[nextRear] = val;
    setBuf(nextBuf);
    setRear(nextRear);
    setNextCharCode((c) => (c >= 90 ? 65 : c + 1));
    setMsg(`enqueue('${val}'): rear = (${rear} + 1) % ${SIZE} = ${nextRear}`);
  };

  const handleDequeue = () => {
    if (isEmpty) {
      setMsg('UNDERFLOW: front == rear 이므로 공백 상태입니다!');
      return;
    }
    const nextFront = (front + 1) % SIZE;
    const removed = buf[nextFront];
    const nextBuf = [...buf];
    nextBuf[nextFront] = null;
    setBuf(nextBuf);
    setFront(nextFront);
    setMsg(`dequeue() → '${removed}': front = (${front} + 1) % ${SIZE} = ${nextFront}`);
  };

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
        <div className="text-xs font-mono">
          <span className="font-bold">CIRCULAR QUEUE (MAX_QUEUE_SIZE = {SIZE})</span>
          <span className="ml-2 text-neutral-500">최대 저장 개수: {SIZE - 1}칸 (front 자리 1칸 비움)</span>
        </div>

        <div className="flex items-center gap-1.5 font-mono text-xs">
          <button
            type="button"
            onClick={handleEnqueue}
            className="px-3 py-1.5 bg-[#111111] text-white font-semibold flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>ENQUEUE</span>
          </button>
          <button
            type="button"
            onClick={handleDequeue}
            className="px-3 py-1.5 border border-black/25 hover:border-black font-semibold flex items-center gap-1"
          >
            <Minus className="w-3.5 h-3.5" />
            <span>DEQUEUE</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setBuf([null, 'A', 'B', 'C', null, null]);
              setFront(0);
              setRear(3);
              setNextCharCode(68);
              setMsg('초기화 완료: front=0, rear=3');
            }}
            className="p-1.5 border border-black/20 hover:border-black"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 font-mono">
        {buf.map((item, idx) => {
          const isF = idx === front;
          const isR = idx === rear;
          return (
            <div
              key={idx}
              className={`border p-3 text-center ${
                isF && isR
                  ? 'border-amber-500 bg-amber-50'
                  : isF
                  ? 'border-blue-600 bg-blue-50/50'
                  : isR
                  ? 'border-[#111111] bg-neutral-100'
                  : 'border-black/15 bg-white'
              }`}
            >
              <div className="text-[10px] text-neutral-400">data[{idx}]</div>
              <div className="text-base font-bold my-1 h-6 flex items-center justify-center">
                {item ?? <span className="text-neutral-300 text-xs">EMPTY</span>}
              </div>
              <div className="text-[10px] font-bold h-4">
                {isF && <span className="text-blue-700 mr-1">FRONT</span>}
                {isR && <span className="text-[#111111]">REAR</span>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono flex flex-wrap justify-between gap-2">
        <span>{msg}</span>
        <span className="font-bold">
          상태: {isEmpty ? 'EMPTY (front == rear)' : isFull ? 'FULL ((rear+1)%6 == front)' : 'NORMAL'}
        </span>
      </div>
    </div>
  );
}