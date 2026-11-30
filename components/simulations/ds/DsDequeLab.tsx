'use client';

import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { TopicLabProps } from '@/content/types';

export default function DsDequeLab({}: TopicLabProps) {
  const SIZE = 6;
  const [buf, setBuf] = useState<(number | null)[]>([null, 10, 20, null, null, null]);
  const [front, setFront] = useState(0);
  const [rear, setRear] = useState(2);
  const [nextNum, setNextNum] = useState(30);
  const [log, setLog] = useState('초기 덱: front=0, rear=2 (원소: 10, 20)');

  const isEmpty = front === rear;
  const isFull = (rear + 1) % SIZE === front;

  const addFront = () => {
    if (isFull) {
      setLog('OVERFLOW: 덱이 포화 상태입니다.');
      return;
    }
    const nextBuf = [...buf];
    nextBuf[front] = nextNum;
    const newFront = (front - 1 + SIZE) % SIZE;
    setBuf(nextBuf);
    setFront(newFront);
    setLog(`add_front(${nextNum}): data[${front}]=${nextNum} 저장 후 front = (${front} - 1 + ${SIZE}) % ${SIZE} = ${newFront}`);
    setNextNum((n) => n + 10);
  };

  const addRear = () => {
    if (isFull) {
      setLog('OVERFLOW: 덱이 포화 상태입니다.');
      return;
    }
    const newRear = (rear + 1) % SIZE;
    const nextBuf = [...buf];
    nextBuf[newRear] = nextNum;
    setBuf(nextBuf);
    setRear(newRear);
    setLog(`add_rear(${nextNum}): rear = (${rear} + 1) % ${SIZE} = ${newRear} 위치에 ${nextNum} 저장`);
    setNextNum((n) => n + 10);
  };

  const deleteFront = () => {
    if (isEmpty) {
      setLog('UNDERFLOW: 덱이 공백 상태입니다.');
      return;
    }
    const newFront = (front + 1) % SIZE;
    const val = buf[newFront];
    const nextBuf = [...buf];
    nextBuf[newFront] = null;
    setBuf(nextBuf);
    setFront(newFront);
    setLog(`delete_front() → ${val}: front = (${front} + 1) % ${SIZE} = ${newFront}`);
  };

  const deleteRear = () => {
    if (isEmpty) {
      setLog('UNDERFLOW: 덱이 공백 상태입니다.');
      return;
    }
    const val = buf[rear];
    const nextBuf = [...buf];
    nextBuf[rear] = null;
    const newRear = (rear - 1 + SIZE) % SIZE;
    setBuf(nextBuf);
    setRear(newRear);
    setLog(`delete_rear() → ${val}: rear = (${rear} - 1 + ${SIZE}) % ${SIZE} = ${newRear}`);
  };

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={addFront} className="px-2.5 py-1 bg-blue-600 text-white font-semibold">
            add_front
          </button>
          <button type="button" onClick={deleteFront} className="px-2.5 py-1 border border-blue-600 text-blue-700 font-semibold">
            delete_front
          </button>
          <button type="button" onClick={addRear} className="px-2.5 py-1 bg-[#111111] text-white font-semibold">
            add_rear
          </button>
          <button type="button" onClick={deleteRear} className="px-2.5 py-1 border border-black/30 font-semibold">
            delete_rear
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setBuf([null, 10, 20, null, null, null]);
            setFront(0);
            setRear(2);
            setNextNum(30);
            setLog('초기화 완료: front=0, rear=2');
          }}
          className="p-1.5 border border-black/20 hover:border-black"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 font-mono">
        {buf.map((item, idx) => {
          const isF = idx === front;
          const isR = idx === rear;
          return (
            <div
              key={idx}
              className={`border p-3 text-center ${
                isF ? 'border-blue-600 bg-blue-50/40' : isR ? 'border-[#111111] bg-neutral-100' : 'border-black/15'
              }`}
            >
              <div className="text-[10px] text-neutral-400">data[{idx}]</div>
              <div className="text-base font-bold my-1 h-6 flex items-center justify-center">
                {item ?? <span className="text-neutral-300 text-xs">-</span>}
              </div>
              <div className="text-[10px] font-bold h-4">
                {isF && <span className="text-blue-700 mr-1">FRONT</span>}
                {isR && <span className="text-[#111111]">REAR</span>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono">
        {log}
      </div>
    </div>
  );
}