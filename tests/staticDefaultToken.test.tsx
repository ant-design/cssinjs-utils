import React from 'react';
import { render } from '@testing-library/react';
import { createCache, StyleProvider } from '@ant-design/cssinjs';
import { genStyleUtils } from '../src';

interface TestTokenMap {
  TestComponent: {
    colorPrimary?: string;
  };
}

describe('static default component token', () => {
  const realToken = { colorPrimary: '#1890ff', TestComponent: {} };
  const { genStyleHooks } = genStyleUtils<TestTokenMap, any, any>({
    usePrefix: () => ({ rootPrefixCls: 'ant', iconPrefixCls: 'anticon' }),
    useToken: () =>
      ({
        theme: { id: 'test' },
        realToken,
        hashId: 'css-dev-only-do-not-override-abc123',
        token: realToken,
        cssVar: { prefix: 'ant', key: 'test' },
      }) as any,
    useCSP: () => ({ nonce: 'nonce' }),
  });

  beforeEach(() => {
    document.head.innerHTML = '';
  });

  it('does not turn the shared default object into self-referencing css vars', () => {
    const defaultToken = { colorPrimary: '#ff0000' };
    const useStyle = genStyleHooks(
      'TestComponent',
      (token) => ({ [token.componentCls]: { color: token.colorPrimary } }),
      defaultToken,
    );

    const Demo = () => {
      useStyle('test-prefix');
      return null;
    };

    render(
      <StyleProvider cache={createCache()}>
        <Demo />
      </StyleProvider>,
    );

    expect(defaultToken).toEqual({ colorPrimary: '#ff0000' });
    const css = Array.from(document.querySelectorAll('style'))
      .map((el) => el.textContent)
      .join('\n');
    expect(css).toContain('--ant-test-component-color-primary:#ff0000');
    expect(css).not.toContain('--ant-test-component-color-primary:var(');
  });
});
