import { supabase } from "../utils/supabase";

export const getAllTodos = async () => {
  const { data, error } = await supabase
    .from("Todo")
    .select("*");

  if (error) {
    console.error("Supabase error:", error);
    return [];
  }

  return data ?? [];
};

export const addTodo = async (title: string) => {
  const { data, error } = await supabase
    .from("Todo")
    .insert([{ title }])
    .select();

  if (error) {
    console.error(error); 
    throw error;
  }

  return data;
};

export const deleteTodo = async (id: number) => {
    await supabase
    .from("Todo")
    .delete()
    .eq("id", id)
};