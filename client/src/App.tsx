import { useState } from "react";
import styled from "styled-components";
import Sidebar from "./components/Sidebar";
import AddNotes from "./pages/AddNotes";
import Calendar from "./pages/Calendar";
import Library from "./pages/Library";
import Notes from "./pages/Notes";
import Tasks from "./pages/Tasks";
import Today from "./pages/Today";
import { GlobalStyle } from "./pages/style/styles";

const pages = { "Add notes": AddNotes, Today, Tasks, Calendar, Notes, Library };
type Name = keyof typeof pages;

const Layout = styled.div` display: flex; min-height: 100vh; @media (max-width: 640px) { flex-direction: column; } `;
const Main = styled.main` flex: 1; min-width: 0; max-width: 48rem; margin: 0 auto; padding: 2rem 1rem; `;

export default function App() {
  const [name, setName] = useState<Name>("Add notes");
  const Page = pages[name];

  return (
    <Layout>
      <GlobalStyle />
      <Sidebar links={Object.keys(pages) as Name[]} active={name} onSelect={setName} />
      <Main>
        <Page />
      </Main>
    </Layout>
  );
}
