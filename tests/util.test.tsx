import genMaxMin from '../src/util/maxmin';
import getComponentToken from '../src/util/getComponentToken';

describe('maxmin', () => {
  const cases = [
    {
      values: [1, 2, 3],
      js: {
        max: 3,
        min: 1,
      },
      css: {
        max: 'max(1px,2px,3px)',
        min: 'min(1px,2px,3px)',
      },
    },
  ];

  cases.forEach(({ values, js, css }, index) => {
    it(`js maxmin ${index + 1}`, () => {
      const { max, min } = genMaxMin('js');
      expect(max(...values)).toEqual(js.max);
      expect(min(...values)).toEqual(js.min);
    });

    it(`css maxmin ${index + 1}`, () => {
      const { max, min } = genMaxMin('css');
      expect(max(...values)).toEqual(css.max);
      expect(min(...values)).toEqual(css.min);
    });
  });
});

describe('getComponentToken', () => {
  it('preserves falsy deprecated token values (0, empty string, false)', () => {
    const warnSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const merged = getComponentToken(
      'Comp' as never,
      {
        Comp: {
          oldPadding: 0,
          oldBg: '',
          oldFlag: false,
        },
      } as any,
      {
        newPadding: 16,
        newBg: '#fff',
        newFlag: true,
        untouched: 8,
      } as any,
      {
        deprecatedTokens: [
          ['oldPadding', 'newPadding'],
          ['oldBg', 'newBg'],
          ['oldFlag', 'newFlag'],
          ['missingOld', 'untouched'],
        ] as any,
      },
    );

    expect(merged.newPadding).toBe(0);
    expect(merged.newBg).toBe('');
    expect(merged.newFlag).toBe(false);
    expect(merged.untouched).toBe(8);
    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining('Component Token `oldPadding` of Comp is deprecated'),
    );
    warnSpy.mockRestore();
  });

  it('prefers falsy new token value over deprecated token value', () => {
    const warnSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const merged = getComponentToken(
      'Comp' as never,
      {
        Comp: {
          oldPadding: 12,
          newPadding: 0,
        },
      } as any,
      {
        newPadding: 16,
      } as any,
      {
        deprecatedTokens: [['oldPadding', 'newPadding']] as any,
      },
    );

    expect(merged.newPadding).toBe(0);
    warnSpy.mockRestore();
  });
});
