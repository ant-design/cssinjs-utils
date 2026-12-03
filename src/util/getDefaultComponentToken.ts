import type { TokenType } from '@ant-design/cssinjs';
import { merge as mergeToken } from './statistic';
import type { GetDefaultToken, GetDefaultTokenFn } from './genStyleUtils';
import type { GlobalToken, TokenMap, TokenMapKey } from '../interface';

function getDefaultComponentToken<
  CompTokenMap extends TokenMap,
  AliasToken extends TokenType,
  C extends TokenMapKey<CompTokenMap>,
>(
  component: C,
  token: GlobalToken<CompTokenMap, AliasToken>,
  getDefaultToken: GetDefaultToken<CompTokenMap, AliasToken, C>,
): any {
  if (typeof getDefaultToken === 'function') {
    return (getDefaultToken as GetDefaultTokenFn<CompTokenMap, AliasToken, C>)(
      mergeToken<any>(token, token[component] ?? {}),
    );
  }
  // Copy so callers can rewrite values without mutating the shared static default token.
  return { ...getDefaultToken };
}

export default getDefaultComponentToken;
