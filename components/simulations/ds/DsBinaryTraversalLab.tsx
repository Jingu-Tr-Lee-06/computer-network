'use client';

import React, { useState, useEffect } from 'react';
import { TopicLabProps } from '@/content/types';

interface BNode {
  id: string;
  label: string;
  x: number;
  y: number;
  left?: string;
  right?: string;
}

const TREE_NODES: Record<string, BNode> = {
  n1: { id: 'n1', label: '+', x: 240, y: 32, left: 'n2', right: 'n3' },
  n2: { id: 'n2', label: '*', x: 140, y: 95, left: 'n4', right: 'n5' },
  n3: { id: 'n3', label: '/', x: 340, y: 95, left: 'n6', right: 'n7' },
  n4: { id: 'n4', label: '3', x: 90, y: 162 },
  n5: { id: 'n5', label: '2', x: 190, y: 162 },
  n6: { id: 'n6', label: '8', x: 290, y: 162 },
  n7: { id: 'n7', label: '4', x: 390, y: 162 },
};

const TRAVERSAL_ORDERS: Record<'preorder' | 'inorder' | 'postorder' | 'level', string[]> = {
  preorder: ['n1', 'n2', 'n4', 'n5', 'n3', 'n6', 'n7'],
  inorder: ['n4', 'n2', 'n5', 'n1', 'n6', 'n3', 'n7'],
  postorder: ['n4', 'n5', 'n2', 'n6', 'n7', 'n3', 'n1'],
  level: ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7'],
};

export default function DsBinaryTraversalLab({
  step,
  setStep,
  isPlaying,
  setIsPlaying,
}: TopicLabProps) {
  const [mode, setMode] = useState<'preorder' | 'inorder' | 'postorder' | 'level'>('postorder');
  const order = TRAVERSAL_ORDERS[mode];
  const clampedStep = Math.min(step, order.length);
  const visited = order.slice(0, clampedStep);
  const currentId = clampedStep > 0 ? order[clampedStep - 1] : null;

  useEffect(() => {
    if (!isPlaying) return;
    if (clampedStep >= order.length) {
      setIsPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStep((s) => s + 1), 650);
    return () => clearTimeout(timer);
  }, [isPlaying, clampedStep, order.length, setStep, setIsPlaying]);

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ['preorder', '전위 (VLR)'],
              ['inorder', '중위 (LVR)'],
              ['postorder', '후위 (LRV) - 수식계산'],
              ['level', '레벨 순회 (큐)'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setMode(key);
                setStep(0);
                setIsPlaying(false);
              }}
              className={`px-2.5 py-1 border ${
                mode === key
                  ? 'border-[#111111] bg-[#111111] text-white font-bold'
                  : 'border-black/20 bg-white hover:border-black'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="font-bold text-blue-700">
          방문 단계: {clampedStep} / {order.length}
        </span>
      </div>

      <div className="border border-black/10 bg-[#FAFAFA] overflow-x-auto">
        <svg viewBox="0 0 480 205" className="w-full min-w-[400px] h-48">
          {Object.values(TREE_NODES).map((node) => (
            <g key={`edges-${node.id}`}>
              {node.left && (
                <line
                  x1={node.x}
                  y1={node.y}
                  x2={TREE_NODES[node.left].x}
                  y2={TREE_NODES[node.left].y}
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                />
              )}
              {node.right && (
                <line
                  x1={node.x}
                  y1={node.y}
                  x2={TREE_NODES[node.right].x}
                  y2={TREE_NODES[node.right].y}
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                />
              )}
            </g>
          ))}

          {Object.values(TREE_NODES).map((node) => {
            const isCurr = node.id === currentId;
            const isVis = visited.includes(node.id);
            return (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={18}
                  fill={isCurr ? '#2563eb' : isVis ? '#111111' : '#ffffff'}
                  stroke={isCurr ? '#2563eb' : '#111111'}
                  strokeWidth="2"
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  className="text-xs font-mono font-bold"
                  fill={isCurr || isVis ? '#ffffff' : '#111111'}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-neutral-500 mr-2">방문 출력 순서:</span>
          <span className="font-bold text-[#111111]">
            {visited.length > 0
              ? visited.map((id) => TREE_NODES[id].label).join(' → ')
              : '(상단 RUN 또는 STEP 버튼으로 순회 시작)'}
          </span>
        </div>
        {mode === 'postorder' && clampedStep === order.length && (
          <span className="font-bold text-emerald-700">수식 트리 계산 결과: (3*2) + (8/4) = 8</span>
        )}
      </div>
    </div>
  );
}