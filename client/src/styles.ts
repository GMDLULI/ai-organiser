import styled, { createGlobalStyle, css } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  :root { --bg:#101e23; --card:#172f38; --text:#f1efe8; --muted:#b3c6cb; --line:#2a4a54; --accent:#ffc857; --on:#101e23; color-scheme: dark; }
  @media (prefers-color-scheme: dark) { :root { --bg:#101e23; --card:#172f38; --text:#f1efe8; --muted:#b3c6cb; --line:#2a4a54; --accent:#ffc857; --on:#101e23; color-scheme: dark; } }
  * { box-sizing: border-box; }
  body { margin:0; background:var(--bg); color:var(--text); font:16px/1.5 system-ui, sans-serif; }
  :focus-visible { outline:3px solid var(--accent); outline-offset:2px; }
`;

export const Button = styled.button<{ $primary?: boolean }>`
  font: inherit; cursor: pointer; padding: .45rem 1rem; border-radius: .5rem;
  border: 1px solid var(--line); background: var(--card); color: var(--text);
  &:hover { border-color: var(--accent); }
  &:disabled { opacity: .5; cursor: not-allowed; }
  ${(p) => p.$primary && css`background: var(--accent); border-color: var(--accent); color: var(--on);`}
`;
export const List = styled.ul` list-style: none; padding: 0; display: grid; gap: .75rem; `;
export const Card = styled.li` background: var(--card); border: 1px solid var(--line); border-radius: .75rem; padding: 1rem; overflow-wrap: anywhere; `;
export const Muted = styled.div` color: var(--muted); font-size: .9rem; margin: .25rem 0 .5rem; `;
export const Title = styled.h2` margin: 0 0 1rem; `;
export const IconButton = styled(Button)` display: grid; place-items: center; width: 2.5rem; height: 2.5rem; padding: 0; border-radius: 50%; `;
