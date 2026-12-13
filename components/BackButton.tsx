import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type BackButtonProps = {
  fallbackTo: string;
  label: string;
  className?: string;
};

export default function BackButton({ fallbackTo, label, className = 'article-btn page-back-btn' }: BackButtonProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    const historyState = window.history.state as { idx?: number } | null;
    if (typeof historyState?.idx === 'number' && historyState.idx > 0) {
      navigate(-1);
      return;
    }
    navigate(fallbackTo);
  };

  return (
    <button type="button" className={className} onClick={handleBack}>
      <ArrowRight size={16} strokeWidth={1.8} />
      <span>{label}</span>
    </button>
  );
}
