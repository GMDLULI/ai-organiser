import TaskList from "../components/TaskList";
import { Title } from "./style/styles";

export default function Tasks() {
  return (
    <>
      <Title>All tasks</Title>
      <TaskList key="all" view="all" />
    </>
  );
}
