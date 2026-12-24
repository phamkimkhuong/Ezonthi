import React from 'react';
import { Atom, BookOpen, Calculator, Dna, FlaskConical, Globe, ScrollText } from 'lucide-react';
import type { SubjectCode } from '@/types';

interface SubjectIconProps {
  subject: SubjectCode;
  size?: number;
  className?: string;
}

export const SubjectIcon: React.FC<SubjectIconProps> = ({ subject, size = 22, className }) => {
  switch (subject) {
    case 'math':
      return <Calculator size={size} className={className} />;
    case 'physics':
      return <Atom size={size} className={className} />;
    case 'chemistry':
      return <FlaskConical size={size} className={className} />;
    case 'english':
      return <Globe size={size} className={className} />;
    case 'biology':
      return <Dna size={size} className={className} />;
    case 'history':
      return <ScrollText size={size} className={className} />;
    default:
      return <BookOpen size={size} className={className} />;
  }
};
