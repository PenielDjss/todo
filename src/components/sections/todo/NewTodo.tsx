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
import { Plus } from "lucide-react"
import { createTodo } from "@/services/TodoAPI"
import { useState } from "react"

export const NewTodo = ({ onRefresh }: { onRefresh: () => void }) => {

    const [open, setOpen] = useState(false); // État pour fermer le Dialog
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const title = formData.get("title") as string;

        try {
            await createTodo(title);
            setOpen(false);      // On ferme le modal
            onRefresh();         // On dit à la page d'accueil de recharger la liste
        } catch (error) {
            console.error("Erreur création :", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button><Plus />Nouvelle tâche</Button>
                </DialogTrigger>

                <DialogContent className="sm:max-w-[425px]">
                    <form onSubmit={handleSubmit}>
                        <DialogHeader>
                            <DialogTitle>Ajouter une tâche</DialogTitle>
                            <DialogDescription>
                                {/*<div className="grid gap-4 py-4">*/}
                                <Label className="py-4" htmlFor="title">Titre</Label>
                                <Input id="title" name="title" required defaultValue="Recoder MineCraft" />
                                {/*</div>*/}
                            </DialogDescription>
                        </DialogHeader>

                        <DialogFooter>
                            <DialogClose className="mt-4" asChild>
                                <Button variant="outline">Annuler</Button>
                            </DialogClose>
                            <Button className="mt-4" type="submit" disabled={loading}>
                                {loading ? "Enregistrement..." : "Enregistrer"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}