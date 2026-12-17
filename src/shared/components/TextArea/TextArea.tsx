import { forwardRef } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import './TextArea.css';

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { className = '', ...props },
  ref
) {
  return (
    <textarea ref={ref} className={`text-area${className ? ` ${className}` : ''}`} {...props} />
  );
});
