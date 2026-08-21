declare module 'react-katex' {
  import { ComponentType, HTMLAttributes } from 'react';

  export interface InlineMathProps extends HTMLAttributes<HTMLElement> {
    math?: string;
    children?: string;
    errorColor?: string;
    renderError?: (error: Error | TypeError) => JSX.Element;
  }

  export interface BlockMathProps extends HTMLAttributes<HTMLElement> {
    math?: string;
    children?: string;
    errorColor?: string;
    renderError?: (error: Error | TypeError) => JSX.Element;
  }

  export const InlineMath: ComponentType<InlineMathProps>;
  export const BlockMath: ComponentType<BlockMathProps>;
}
