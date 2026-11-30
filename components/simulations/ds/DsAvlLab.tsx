'use client';

import React, { useState } from 'react';
import { RotateCcw, Plus } from 'lucide-react';
import { TopicLabProps } from '@/content/types';

interface AvlNode {
  key: number;
  left: AvlNode | null;
  right: AvlNode | null;
  height: number;
}

const getH = (n: AvlNode | null): number => (n ? n.height : 0);
const getBf = (n: AvlNode | null): number => (n ? getH(n.left) - getH(n.right) : 0);

function rotateRight(y: AvlNode): AvlNode {
  const x = y.left!;
  const T2 = x.right;
  x.right = y;
  y.left = T2;
  y.height = Math.max(getH(y.left), getH(y.right)) + 1;
  x.height = Math.max(getH(x.left), getH(x.right)) + 1;
  return x;
}

function rotateLeft(x: AvlNode): AvlNode {
  const y = x.right!;
  const T2 = y.left;
  y.left = x;
  x.right = T2;
  x.height = Math.max(getH(x.left), getH(x.right)) + 1;
  y.height = Math.max(getH(y.left), getH(y.right)) + 1;
  return y;
}

function insertAvl(node: AvlNode | null, key: number, logs: string[]): AvlNode {
  if (!node) return { key, left: null, right: null, height: 1 };
  if (key < node.key) node.left = insertAvl(node.left, key, logs);
  else if (key > node.key) node.right = insertAvl(node.right, key, logs);
  else return node;

  node.height = 1 + Math.max(getH(node.left), getH(node.right));
  const bf = getBf(node);

  if (bf > 1 && key < node.left!.key) {
    logs.push(`노드(${node.key}) BF=+2 → LL 불균형: rotate_right(${node.key}) 실행`);
    return rotateRight(node);
  }
  if (bf < -1 && key > node.right!.key) {
    logs.push(`노드(${node.key}) BF=-2 → RR 불균형: rotate_left(${node.key}) 실행`);
    return rotateLeft(node);
  }
  if (bf > 1 && key > node.left!.key) {
    logs.push(`노드(${node.key}) BF=+2 → LR 불균형: rotate_left(${node.left!.key}) 후 rotate_right(${node.key}) 실행`);
    node.left = rotateLeft(node.left!);
    return rotateRight(node);
  }
  if (bf < -1 && key < node.right!.key) {
    logs.push(`노드(${node.key}) BF=-2 → RL 불균형: rotate_right(${node.right!.key}) 후 rotate_left(${node.key}) 실행`);
    node.right = rotateRight(node.right!);
    return rotateLeft(node);
  }
  return node;
}

export default function DsAvlLab({}: TopicLabProps) {
  const [keys, setKeys] = useState<number[]>([30, 10, 20]);
  const [inputVal, setInputVal] = useState('40');

  let root: AvlNode | null = null;
  const logs: string[] = [];
  for (const k of keys) root = insertAvl(root, k, logs);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(inputVal, 10);
    if (Number.isNaN(num) || keys.includes(num)) return;
    setKeys([...keys, num]);
    setInputVal('');
  };

  const renderSvg = (node: AvlNode | null, x: number, y: number, dx: number): React.ReactNode => {
    if (!node) return null;
    const bf = getBf(node);
    return (
      <g key={node.key}>
        {node.left && <line x1={x} y1={y} x2={x - dx} y2={y + 56} stroke="#94a3b8" strokeWidth="1.5" />}
        {node.right && <line x1={x} y1={y} x2={x + dx} y2={y + 56} stroke="#94a3b8" strokeWidth="1.5" />}
        {renderSvg(node.left, x - dx, y + 56, Math.max(dx * 0.55, 24))}
        {renderSvg(node.right, x + dx, y + 56, Math.max(dx * 0.55, 24))}
        <circle cx={x} cy={y} r={17} fill="#111111" />
        <text x={x} y={y + 4} textAnchor="middle" fill="#ffffff" className="text-xs font-mono font-bold">
          {node.key}
        </text>
        <text x={x + 21} y={y - 7} fill="#2563eb" className="text-[10px] font-mono">
          BF:{bf > 0 ? `+${bf}` : bf}
        </text>
      </g>
    );
  };

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setKeys([30, 20, 10])} className="px-2 py-1 border border-black/20 bg-neutral-50">
            LL (30→20→10)
          </button>
          <button type="button" onClick={() => setKeys([10, 20, 30])} className="px-2 py-1 border border-black/20 bg-neutral-50">
            RR (10→20→30)
          </button>
          <button type="button" onClick={() => setKeys([30, 10, 20])} className="px-2 py-1 border border-black/20 bg-neutral-50">
            LR (30→10→20)
          </button>
          <button type="button" onClick={() => setKeys([10, 30, 20])} className="px-2 py-1 border border-black/20 bg-neutral-50">
            RL (10→30→20)
          </button>
        </div>

        <form onSubmit={handleAdd} className="flex items-center gap-1.5">
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-16 px-2 py-1 border border-black/25"
          />
          <button type="submit" className="px-2.5 py-1 bg-[#111111] text-white font-semibold flex items-center gap-1">
            <Plus className="w-3.5 h-3.5" />
            <span>삽입</span>
          </button>
          <button type="button" onClick={() => setKeys([30, 10, 20])} className="p-1.5 border border-black/20">
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      <div className="border border-black/10 bg-[#FAFAFA] overflow-x-auto">
        <svg viewBox="0 0 600 220" className="w-full min-w-[480px] h-52">
          {renderSvg(root, 300, 32, 120)}
        </svg>
      </div>

      <div className="p-2.5 bg-blue-50/40 border border-blue-200 text-xs font-mono text-blue-950">
        {logs.length > 0 ? logs[logs.length - 1] : '모든 노드의 균형 인수 |BF| ≤ 1 유지 중'}
      </div>
    </div>
  );
}