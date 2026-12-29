import styled from "styled-components";

// :root {
//   --bg: #f5f6fa; --card: #fff; --text: #1b2140; --muted: #5d6480;
//   --line: #e0e3ee; --accent: #3b4fb8; --on-accent: #fff;
//   color-scheme: light dark;
//   font-family: system-ui, sans-serif;
//   line-height: 1.5;
// }
// @media (prefers-color-scheme: dark) {
//   :root {
//     --bg: #12141f; --card: #1c1f2e; --text: #eceef8; --muted: #a4aac4;
//     --line: #303449; --accent: #9aaaff; --on-accent: #12141f;
//   }
// }
export const ImporterContainer = styled.div`
    display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; margin-bottom: 1rem; `

export const ImporterText = styled.p`
  width: 100%;
  margin: 0;
  color: var(--muted);
`;