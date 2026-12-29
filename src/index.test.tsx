import { createRef } from 'react';
import { render } from '@testing-library/react';
import AspectRatio from '.';

describe('AspectRatio Component', () => {
  it('should render correctly', () => {
    const { container } = render(<AspectRatio>Content</AspectRatio>);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should apply default class name', () => {
    const { container } = render(<AspectRatio>Content</AspectRatio>);
    expect(container.firstChild).toHaveClass('react-aspect-ratio-placeholder');
  });

  it('should apply custom class name', () => {
    const customClassName = 'custom-class';
    const { container } = render(<AspectRatio className={customClassName}>Content</AspectRatio>);
    expect(container.firstChild).toHaveClass(customClassName);
  });

  it('should apply custom style', () => {
    const customStyle = { backgroundColor: 'red' };
    const { container } = render(<AspectRatio style={customStyle}>Content</AspectRatio>);
    expect(container.firstChild).toHaveStyle(customStyle);
  });

  it('should apply custom ratio', () => {
    const customRatio = 1.5;
    const { container } = render(<AspectRatio ratio={customRatio}>Content</AspectRatio>);
    expect(container.firstChild).toHaveStyle({ '--aspect-ratio': `(${customRatio})` });
  });

  it('should only match children through the style attribute in the fallback', () => {
    const css: string = jest.requireActual('fs').readFileSync('aspect-ratio.css', 'utf8');
    const [modern, fallback] = css.split('@supports not (color: if(style(');
    // `[style] > child` restyles the whole page when the inline style of <body> changes.
    expect(modern).not.toMatch(/^\s*\[style[^{,]*>/m);
    expect(fallback).toContain('[style*="--aspect-ratio"] > :first-child');
  });

  it('should match only direct children through the style query', () => {
    const css: string = jest.requireActual('fs').readFileSync('aspect-ratio.css', 'utf8');
    const [modern] = css.split('@supports not (color: if(style(');
    const [box, children] = modern.split('@container style(--react-aspect-ratio-box: 1) {');
    expect(box).toMatch(/\[style\*="--aspect-ratio"\] {\s*--react-aspect-ratio-box: 1;/);
    // Without the reset, the inherited marker also matches deeper descendants.
    expect(children).toMatch(/\* {\s*--react-aspect-ratio-box: initial;/);
    expect(children).toMatch(/img:nth-child\(n\) {\s*height: auto;/);
    expect(children).toMatch(/:first-child:first-child {\s*position: absolute;/);
  });

  it('should forward ref to the underlying element', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(<AspectRatio ref={ref}>Content</AspectRatio>);
    expect(ref.current).toBe(container.firstChild);
  });
});
