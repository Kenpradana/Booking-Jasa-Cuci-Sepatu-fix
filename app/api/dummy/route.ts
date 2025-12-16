import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    // Dummy behavior: echo back and return success
    return NextResponse.json({ message: 'Dummy endpoint received data', data: body }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
