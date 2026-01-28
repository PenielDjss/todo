import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Pencil } from "lucide-react"
import { updateTodo, getOneTodo } from "@/services/TodoAPI"
import { useState, useEffect } from "react"

interface UpdateTodoProps {
    id: number;
    onRefresh: () => void;
}

export const UpdateTodo = ({ id, onRefresh }: UpdateTodoProps) => {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const [title, setTitle] = useState("");
    const [status, setStatus] = useState<"new" | "doing" | "completed">("new");

    // Charger les données quand on ouvre le modal
    useEffect(() => {
        if (open) {
            const fetchCurrentTodo = async () => {
                try {
                    const res = await getOneTodo(id);
                    setTitle(res.data.title);
                    setStatus(res.data.status);
                } catch (err) {
                    console.error("Erreur chargement tâche", err);
                }
            };
            fetchCurrentTodo();
        }
    }, [open, id]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        try {
            await updateTodo(id, {
                title: title,
                status: status
            });
            setOpen(false);
            onRefresh();
        } catch (error) {
            console.error("Erreur modification :", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon"><Pencil className="h-4 w-4" /></Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Modifier la tâche</DialogTitle>
                        <DialogDescription>
                            Modifiez les détails de votre tâche ci-dessous.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="edit-title">Titre</Label>
                            <Input
                                id="edit-title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>

                        <div className="grid gap-2">
                            <Label htmlFor="edit-status">Statut</Label>
                            <select
                                id="edit-status"
                                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                value={status}
                                onChange={(e) => setStatus(e.target.value as any)}
                            >
                                <option value="new">À faire</option>
                                <option value="doing">En cours</option>
                                <option value="completed">Terminé</option>
                            </select>
                        </div>
                    </div>

                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline" type="button">Annuler</Button>
                        </DialogClose>
                        <Button type="submit" disabled={loading}>
                            {loading ? "Enregistrement..." : "Mettre à jour"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}