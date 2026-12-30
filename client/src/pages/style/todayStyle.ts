import styled from "styled-components";

export const COLOURS = { high: "#ff8a6b", medium: "#ffc857", low: "#7fa3ab" };

export const Muted = styled.p` margin: .25rem 0 .75rem; opacity: .75; `;
export const Bar = styled.progress`
  width: 100%; height: .5rem; appearance: none; border: 0; border-radius: 1rem; overflow: hidden; background: var(--line); accent-color: #5ee6c0;
  &::-webkit-progress-bar { background: var(--line); }
  &::-webkit-progress-value { background: #5ee6c0; }
  &::-moz-progress-bar { background: #5ee6c0; }
`;
export const Stats = styled.div` display: grid; grid-template-columns: repeat(3, 1fr); gap: .875rem; margin: 1rem 0; `;
export const Stat = styled.div<{ $colour: string }>`
  background: var(--card); border-radius: .75rem; padding: .875rem 1.125rem;
  strong { display: block; font-size: 1.75rem; color: ${(p) => p.$colour}; }
`;
export const Focus = styled.div` background: rgba(255, 90, 100, .2); border: 1px solid #ff8a6b; border-radius: .75rem; padding: 1rem 1.125rem; h3 { margin: 0; } `;
export const Heading = styled.h4<{ $colour: string }>` text-transform: uppercase; font-size: .85rem; margin: 1rem 0 .5rem; color: ${(p) => p.$colour}; `;
export const Row = styled.div<{ $edge: string; $late: boolean }>`
  display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; padding: .875rem 1rem; margin-bottom: .75rem; border-radius: .75rem;
  border-left: 5px solid ${(p) => p.$edge}; background: ${(p) => (p.$late ? "rgba(255, 90, 100, .2)" : "var(--card)")};
  input { width: 1.2rem; height: 1.2rem; }
  div { flex: 1; min-width: 10rem; } small { display: block; opacity: .75; }
  details { font-size: .85rem; } summary { cursor: pointer; color: #2bb592; }
`;
export const Avatar = styled.span` width: 2.25rem; height: 2.25rem; border-radius: 50%; display: grid; place-items: center; background: var(--line); font-weight: 700; `;