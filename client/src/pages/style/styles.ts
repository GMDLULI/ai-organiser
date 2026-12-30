import styled, { createGlobalStyle, css } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  :root { --bg:#f5f6fa; --card:#fff; --text:#1b2140; --muted:#5d6480; --line:#e0e3ee; --accent:#3b4fb8; --on:#fff; color-scheme: light dark; }
  @media (prefers-color-scheme: dark) { :root { --bg:#12141f; --card:#1c1f2e; --text:#eceef8; --muted:#a4aac4; --line:#303449; --accent:#9aaaff; --on:#12141f; } }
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
export const Card = styled.li` 
  background: var(--card); 
  border: 1px solid var(--line); 
  border-radius: .75rem; 
  padding: 1rem; 
  overflow-wrap: anywhere; `;
export const Muted = styled.div` color: var(--muted); font-size: .9rem; margin: .25rem 0 .5rem; `;
export const Title = styled.h2` margin: 0 0 1rem; `;
export const Area = styled.textarea` display: block; width: 100%; margin: .5rem 0 .75rem; padding: .9rem; font: inherit; resize: vertical; border: 1px solid var(--line); border-radius: .75rem; background: var(--card); color: var(--text); `;
export const Row = styled.div` display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; `;
