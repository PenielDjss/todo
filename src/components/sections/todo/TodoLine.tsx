import { Field } from "@/components/ui/field"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import type { Todo } from "@/types/todo"
import { Button } from "@/components/ui/button";
import { DeleteIcon } from "lucide-react";
import { deleteOneTodo, toggleTodo } from "@/services/TodoAPI";
import { UpdateTodo } from "./UpdateTodo";

type TodoItemProps = {
    todo: Todo;
    onRefresh: () => void;
};

const TodoLine = ({ todo, onRefresh }: TodoItemProps) => {

    const handleDelete = async () => {
        if (window.confirm("Supprimer cette tâche ?")) {
            try {
                await deleteOneTodo(todo.id);
                onRefresh();
            } catch (error) {
                console.error("Erreur suppression", error);
            }
        }
    };
    const handleToggle = async () => {
        try {
            await toggleTodo(todo.id);
            onRefresh();
        } catch (error) {
            console.error("Erreur lors du changement de statut :", error);
        }
    };

    return (
        <div className="flex items-center justify-between bg-muted w-full rounded-sm p-4 border mb-2">
            <Field orientation="horizontal" className="flex-1">
                <Checkbox
                    id={`check-${todo.id}`}
                    checked={todo.status === "completed"}
                    onCheckedChange={handleToggle}
                />
                <Label
                    htmlFor={`check-${todo.id}`}
                    className={`ml-2 cursor-pointer ${todo.status === "completed" ? "line-through opacity-50" : ""}`}
                >
                    {todo.title}
                </Label>
            </Field>

            <div className="flex gap-2">
                <UpdateTodo id={todo.id} onRefresh={onRefresh} />

                <Button
                    variant='destructive'
                    size="icon"
                    onClick={handleDelete}
                >
                    <DeleteIcon size={16} />
                </Button>
            </div>
        </div>
    )
}

export default TodoLine