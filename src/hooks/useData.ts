import { useEffect, useState } from "react"
import { supabase } from "../utils/supabase"

export type Usuario = {
    id: number,
    nombre: string,
    telefono: string
}

function useData() {
    const [datos, setDatos] = useState<Usuario[]>([])

    const traer = async () => {
        const { data } = await supabase.from("usuario").select("*")
        if (data) {
            setDatos(data)
        }
    }

    const insertar = async (nombre: string, telefono: string) => {
        try {
            const { error } = await supabase.from("usuario").insert([{ nombre, telefono }])

            if (error) {
                console.log(error)
            }
            await traer()

        }
        catch (error) {
            console.log(error)
        }
    }

    const actualizar = async (id: number, nombre: string, telefono: string) => {
        try {
           const { error } = await supabase.from("usuario").update({ nombre, telefono }).eq("id", id)
            if (error) {
                console.log(error)
            }
            await traer()
        }
        catch (error) {
            console.log(error)
        }
    }
    
    const eliminar = async (id: number) => {
        try {
           const { error } = await supabase.from("usuario").delete().eq("id", id)
            if (error) {
                console.log(error)
            }
            await traer()
        }
        catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        traer()
    }, [])

    return {
        datos,
        insertar,
        actualizar,
        eliminar
    }
}

export default useData