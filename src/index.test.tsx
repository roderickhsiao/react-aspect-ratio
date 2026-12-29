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

  it('should mark the element for the stylesheet', () => {
    const { container } = render(<AspectRatio>Content</AspectRatio>);
    expect(container.firstChild).toHaveAttribute('data-aspect-ratio');
  });

  it('should not key the stylesheet on the style attribute', () => {
    const css = jest
      .requireActual('fs')
      .readFileSync('aspect-ratio.css', 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '');
    expect(css).toContain('[data-aspect-ratio] > :first-child');
    expect(css).not.toContain('[style');
  });

  it('should forward ref to the underlying element', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(<AspectRatio ref={ref}>Content</AspectRatio>);
    expect(ref.current).toBe(container.firstChild);
  });
});
