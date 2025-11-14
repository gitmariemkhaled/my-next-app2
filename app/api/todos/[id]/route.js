import { Todo } from "@/lib/models/todo";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  try {
    const { id } = await params;
    const todo = await Todo.findById(id);

    return NextResponse.json(todo, { status: 200 });
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
}
