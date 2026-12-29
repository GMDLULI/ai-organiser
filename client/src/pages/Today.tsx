import TaskList from "../components/TaskList";
import { Title } from "./style/styles";

export default function Today() {
  return (
    <>
      <Title>Today</Title>
      <TaskList key="today" view="today" />
    </>
  );
}
