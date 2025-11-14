import { dbConnection } from "@/lib/dbConnection";
import { Todo } from "@/lib/models/todo";
import { NextResponse } from "next/server";

dbConnection();

export async function GET() {
  try {
    const todos = await Todo.find();
    return NextResponse.json(todos, { status: 200 });
  } catch (error) {
    console.log("ERROR GET TODOS", error);
    return NextResponse(error, { status: 500 });
  }
}

/*
export async function POST(req) {
  try {
    const { title, author } = await req.json();
    const todo = await Todo.create({ title, author });

    return NextResponse.json(
      { message: "Todo Created Successfully", todo },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ message: error }, { status: 500 });
  }
}
  */
