import { useState, useEffect } from "react" // <--- Importe les Hooks
import Todos from "@/components/sections/Todos"
import { NewTodo } from "@/components/sections/todo/NewTodo"
import { fetchTodos } from "@/services/TodoAPI"

const Accueil = () => {
    const [todos, setTodos] = useState([])
    const [loading, setLoading] = useState(true)

    const loadData = async () => {
        try {
            const res = await fetchTodos()
            setTodos(res.data)
        } catch (error) {
            console.error("Erreur lors du chargement :", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadData()
    }, [])
    return (
        <div className="flex flex-col w-full min-h-svh">
            <div className="mx-4 flex ustify-end">
                <NewTodo onRefresh={loadData} />
            </div>
            <div className="w-full">
                {loading ? (
                    <p>Chargement des tâches...</p>
                ) : (
                    <Todos todos={todos} onRefresh={loadData} />
                )}
            </div>
        </div>
    )
}

export default Accueil