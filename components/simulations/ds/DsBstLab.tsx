'use client';

import React, { useState } from 'react';
import { Plus, Trash2, RotateCcw } from 'lucide-react';
import { TopicLabProps } from '@/content/types';

interface BstNode {
  key: number;
  left: BstNode | null;
  right: BstNode | null;
}

function insertBst(root: BstNode | null, key: number): BstNode {
  if (!root) return { key, left: null, right: null };
  if (key < root.key) root.left = insertBst(root.left, key);
  else if (key > root.key) root.right = insertBst(root.right, key);
  return root;
}

function minValueNode(node: BstNode): BstNode {
  let curr = node;
  while (curr.left) curr = curr.left;
  return curr;
}

function deleteBst(root: BstNode | null, key: number, logs: string[]): BstNode | null {
  if (!root) return null;
  if (key < root.key) {
    root.left = deleteBst(root.left, key, logs);
  } else if (key > root.key) {
    root.right = deleteBst(root.right, key, logs);
  } else {
    if (!root.left && !root.right) {
      logs.push(`키 ${key} 삭제: 단말 노드(차수 0) → 즉시 제거`);
      return null;
    }
    if (!root.left) {
      logs.push(`키 ${key} 삭제: 오른쪽 자식만 존재(차수 1) → 오른쪽 서브트리로 대체`);
      return root.right;
    }
    if (!root.right) {
      logs.push(`키 ${key} 삭제: 왼쪽 자식만 존재(차수 1) → 왼쪽 서브트리로 대체`);
      return root.left;
    }
    const succ = minValueNode(root.right);
    logs.push(`키 ${key} 삭제: 자식 2개(차수 2) → 오른쪽 서브트리 최소값(후계자 ${succ.key})으로 키 대체 후 ${succ.key} 삭제`);
    root.key = succ.key;
    root.right = deleteBst(root.right, succ.key, []);
  }
  return root;
}

function inorderBst(node: BstNode | null): number[] {
  if (!node) return [];
  return [...inorderBst(node.left), node.key, ...inorderBst(node.right)];
}

export default function DsBstLab({}: TopicLabProps) {
  const [keys, setKeys] = useState<number[]>([35, 18, 68, 7, 26, 99, 22, 30]);
  const [inputVal, setInputVal] = useState('25');
  const [log, setLog] = useState('초기 BST 구성 완료 (중위 순회 시 오름차순 정렬)');

  let root: BstNode | null = null;
  for (const k of keys) root = insertBst(root, k);

  const handleInsert = () => {
    const num = parseInt(inputVal, 10);
    if (Number.isNaN(num) || keys.includes(num)) return;
    setKeys([...keys, num]);
    setLog(`키 ${num} 삽입 완료`);
    setInputVal('');
  };

  const handleDelete = (target: number) => {
    const logs: string[] = [];
    let tree: BstNode | null = null;
    for (const k of keys) tree = insertBst(tree, k);
    deleteBst(tree, target, logs);
    setKeys(keys.filter((k) => k !== target));
    if (logs[0]) setLog(logs[0]);
  };

  const renderSvg = (node: BstNode | null, x: number, y: number, dx: number): React.ReactNode => {
    if (!node) return null;
    return (
      <g key={node.key}>
        {node.left && (
          <line x1={x} y1={y} x2={x - dx} y2={y + 56} stroke="#94a3b8" strokeWidth="1.5" />
        )}
        {node.right && (
          <line x1={x} y1={y} x2={x + dx} y2={y + 56} stroke="#94a3b8" strokeWidth="1.5" />
        )}
        {renderSvg(node.left, x - dx, y + 56, Math.max(dx * 0.55, 22))}
        {renderSvg(node.right, x + dx, y + 56, Math.max(dx * 0.55, 22))}
        <circle cx={x} cy={y} r={16} fill="#111111" />
        <text x={x} y={y + 4} textAnchor="middle" fill="#ffffff" className="text-xs font-mono font-bold">
          {node.key}
        </text>
      </g>
    );
  };

  return (
    <div className="bg-white border border-black/15 p-4 space-y-4 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3 font-mono text-xs">
        <div className="flex items-center gap-1.5">
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="키 입력"
            className="w-20 px-2 py-1 border border-black/25"
          />
          <button
            type="button"
            onClick={handleInsert}
            className="px-2.5 py-1 bg-[#111111] text-white font-semibold flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>insert_node</span>
          </button>
          <button
            type="button"
            onClick={() => handleDelete(18)}
            className="px-2.5 py-1 border border-rose-600 text-rose-700 font-semibold flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>delete_node(18) [차수2]</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setKeys([35, 18, 68, 7, 26, 99, 22, 30]);
            setLog('초기 BST 복원 완료');
          }}
          className="p-1.5 border border-black/20 hover:border-black"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="border border-black/10 bg-[#FAFAFA] overflow-x-auto">
        <svg viewBox="0 0 600 245" className="w-full min-w-[480px] h-56">
          {renderSvg(root, 300, 30, 125)}
        </svg>
      </div>

      <div className="p-2.5 bg-neutral-50 border border-black/10 text-xs font-mono space-y-1">
        <div className="text-blue-700 font-semibold">• {log}</div>
        <div>• 중위 순회(Inorder): [{inorderBst(root).join(' → ')}]</div>
      </div>
    </div>
  );
}