export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export interface TodoFormData {
  title: string;
  completed: boolean;
}