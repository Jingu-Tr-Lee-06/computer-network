import { ChapterPackage } from '../types';
import { s27_1 } from './s1-snmp-smi-mib';

export const ch27Package: ChapterPackage = {
  id: 'ch27',
  part: 'Part VI',
  partTitle: '응용 계층 (Application Layer)',
  num: 'Ch.27',
  title: '네트워크 관리 (Network Management: SNMP)',
  intro: 'SNMP 관리자-에이전트 구조, SMI 데이터 정의 규칙, MIB-II OID 계층 트리 및 Get/Set/Trap PDU와 UDP 161/162번 포트를 학습합니다.',
  sections: [s27_1],
};