import React from 'react';
import { ChapterGuide } from '@/data/chapterGuides';

export interface TopicLabProps {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface WorkedExample {
  title: string;
  problem: string;
  solutionSteps: string[];
  answer: string;
}

export interface PracticeProblem {
  code: string;       // 예: 'P-7'
  question: string;
  solution: string;
}

export interface SubSectionBlock {
  subNum: string;     // 예: '1.1.1'
  title: string;      // 예: '구성요소 (Components)'
  paragraphs: string[];
  bullets?: { label: string; text: string }[];
  formula?: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface SectionModule {
  id: string;                 // 예: '1.1'
  sectionNum: string;         // 예: '1.1'
  title: string;              // 예: '데이터 통신 (Data Communications)'
  lead: string;               // 절 도입부 개요
  subsections: SubSectionBlock[];
  examples?: WorkedExample[];
  problems?: PracticeProblem[];
  keyTerms?: { term: string; def: string }[];
  LabComponent?: React.ComponentType<TopicLabProps>;
  labGuide?: ChapterGuide;    // 소챕터별 1:1 매칭 실습 가이드
}

export interface ChapterPackage {
  id: string;
  part: string;
  partTitle: string;
  num: string;
  title: string;
  intro: string;
  sections: SectionModule[];
}