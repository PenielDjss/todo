import TodoLine from "./todo/TodoLine";
import type { Todo } from "@/types/todo"

interface TodosProps {
    todos: Todo[];
    onRefresh: () => void
  }

const Todos = ({ todos , onRefresh}: TodosProps) => {
    return (
        <div className="w-full p-4 flex flex-col gap-4">
            {todos.map((t) => <TodoLine key={t.id} todo={t}  onRefresh={onRefresh}/>)}
        </div>
    )
}

export default Todos