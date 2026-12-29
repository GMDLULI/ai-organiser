import styled from "styled-components";


export const Nav = styled.nav`
  width: 14rem; flex-shrink: 0; position: sticky; top: 0; height: 100vh; padding: 1.5rem 1rem;
  display: flex; flex-direction: column; gap: .35rem; background: var(--card); border-right: 1px solid var(--line);
  @media (max-width: 640px) { width: 100%; height: auto; flex-direction: row; overflow-x: auto; padding: .5rem; z-index: 1; }
`;
export const Brand = styled.strong` font-size: 1.25rem; margin: 0 .75rem 1rem; @media (max-width: 640px) { display: none; } `;
export const Link = styled.button<{ $active: boolean }>`
  font: inherit; text-align: left; white-space: nowrap; cursor: pointer; border: 0; border-radius: .5rem; padding: .6rem .75rem;
  background: ${(p) => (p.$active ? "var(--accent)" : "transparent")};
  color: ${(p) => (p.$active ? "var(--on)" : "var(--text)")};
`;