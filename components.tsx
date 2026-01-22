
import React, { ReactNode } from 'react';
import { LucideIcon, Loader2, X, CheckCircle2, Info, AlertCircle } from 'lucide-react';

// --- BUTTON COMPONENT ---
interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark' | 'emerald';
  size?: 'md' | 'lg' | 'xl';
  icon?: LucideIcon;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}

export const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  disabled,
  loading,
  className = '',
  type = 'button'
}: ButtonProps) => {
  const baseStyles = "inline-flex items-center justify-center font-bold transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl gap-2";
  
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-100",
    secondary: "bg-blue-50 hover:bg-blue-100 text-blue-600",
    outline: "border border-slate-200 hover:bg-slate-50 text-slate-600",
    ghost: "text-slate-500 hover:text-slate-900 hover:bg-slate-50",
    dark: "bg-slate-900 hover:bg-black text-white shadow-xl",
    emerald: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-100"
  };

  const sizes = {
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
    xl: "px-10 py-5 text-lg"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : Icon && <Icon className="w-5 h-5" />}
      {children}
    </button>
  );
};

// --- ALERT COMPONENT ---
interface AlertProps {
  type?: 'info' | 'warning' | 'success' | 'error';
  title?: string;
  children: ReactNode;
  className?: string;
}

export const Alert = ({ type = 'info', title, children, className = '' }: AlertProps) => {
  const styles = {
    info: {
      bg: "bg-blue-50 border-blue-100 text-blue-800",
      icon: <Info className="w-5 h-5" />,
      titleColor: "text-blue-900"
    },
    warning: {
      bg: "bg-amber-50 border-amber-100 text-amber-800",
      icon: <AlertCircle className="w-5 h-5" />,
      titleColor: "text-amber-900"
    },
    success: {
      bg: "bg-emerald-50 border-emerald-100 text-emerald-800",
      icon: <CheckCircle2 className="w-5 h-5" />,
      titleColor: "text-emerald-900"
    },
    error: {
      bg: "bg-rose-50 border-rose-100 text-rose-800",
      icon: <AlertCircle className="w-5 h-5" />,
      titleColor: "text-rose-900"
    }
  };

  const current = styles[type];

  return (
    <div className={`${current.bg} border rounded-2xl p-5 flex items-start gap-4 shadow-sm ${className}`}>
      <div className="mt-0.5">{current.icon}</div>
      <div className="space-y-1">
        {title && <p className={`text-sm font-bold uppercase tracking-wider ${current.titleColor}`}>{title}</p>}
        <div className="text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
};

// --- TEXT FIELD COMPONENT ---
interface TextFieldProps {
  label?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  helperText?: string;
  className?: string;
  rows?: number;
}

export const TextField = ({
  label,
  value,
  onChange,
  placeholder,
  helperText,
  className = '',
  rows = 3
}: TextFieldProps) => (
  <div className={`space-y-2 ${className}`}>
    {label && (
      <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
        {label}
      </label>
    )}
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none shadow-inner placeholder:text-slate-300"
    />
    {helperText && (
      <p className="text-xs text-slate-400 flex items-center gap-2 px-1">
        <CheckCircle2 className="w-3.5 h-3.5" />
        {helperText}
      </p>
    )}
  </div>
);

// --- MODAL COMPONENT ---
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string;
}

export const Modal = ({ isOpen, onClose, children, maxWidth = 'max-w-5xl' }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div 
        className={`bg-white rounded-[3rem] ${maxWidth} w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl relative animate-in zoom-in-95 duration-500`}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-3 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors text-slate-600"
        >
          <X className="w-6 h-6" />
        </button>
        {children}
      </div>
    </div>
  );
};

// --- ANGLE CONFIG CARD ---
interface AngleCardProps {
  angle: number;
  label: string;
  description: string;
  onChange: (val: string) => void;
  icon: LucideIcon;
}

export const AngleCard = ({ angle, label, description, onChange, icon: Icon }: AngleCardProps) => (
  <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 space-y-6 group">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
          <Icon className="w-7 h-7" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">{angle}° – {label}</h3>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em]">Ângulo Reto</span>
          </div>
        </div>
      </div>
    </div>
    <TextField
      label="Alterações para este ângulo (opcional)"
      value={description}
      onChange={onChange}
      placeholder="Ex: adicionar cicatriz, mostrar detalhes da mochila, etc..."
      helperText="Se vazio, a imagem será gerada sem alterações."
      rows={4}
    />
  </div>
);
