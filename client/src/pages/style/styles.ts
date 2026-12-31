import styled, { createGlobalStyle, css } from "styled-components";

export const GlobalStyle = createGlobalStyle`
 :root { --bg:#101e23; --card:#172f38; --text:#f1efe8; --muted:#b3c6cb; --line:#2a4a54; --accent:#ffc857; --on:#101e23; color-scheme: dark; }
  @media (prefers-color-scheme: dark) {:root { --bg:#101e23; --card:#172f38; --text:#f1efe8; --muted:#b3c6cb; --line:#2a4a54; --accent:#ffc857; --on:#101e23; color-scheme: dark; } }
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
export const IconButton = styled(Button)` display: grid; place-items: center; width: 2.5rem; height: 2.5rem; padding: 0; border-radius: 50%; `;


export const Screen = styled.main` min-height: 100vh; display: grid; place-items: center; padding: 1rem; background: #101e23; color: #f1efe8; font-family: system-ui, sans-serif; `;
export const Form = styled.form`
  width: 100%; max-width: 22rem; display: grid; gap: .75rem; padding: 1.5rem; background: #172f38; border-radius: .75rem;
  h1 { margin: 0; } label { display: grid; gap: .25rem; }
  input, button { font: inherit; padding: .6rem; border-radius: .5rem; border: 1px solid #2a4a54; }
  button { cursor: pointer; background: #ffc857; color: #101e23; border: 0; }
  button[type="button"] { background: none; color: #ffc857; }
`;
export const Logout = styled.button` position: fixed; top: .75rem; right: .75rem; z-index: 2; font: inherit; cursor: pointer; padding: .35rem .8rem; border-radius: .5rem; border: 1px solid #2a4a54; background: #172f38; color: #f1efe8; `;
