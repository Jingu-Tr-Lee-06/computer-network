'use client';

import React from 'react';
import { DS_CURRICULUM } from '@/data/subjects/dsCurriculum';
import { DS_PACKAGES } from '@/content/subjects/data-structure/registry';
import SubjectWorkspace from '@/components/workspace/SubjectWorkspace';

export default function DataStructurePage() {
  return (
    <SubjectWorkspace
      subjectId="data-structure"
      subjectShortLabel="DS & ALGO"
      curriculum={DS_CURRICULUM}
      packages={DS_PACKAGES}
    />
  );
}