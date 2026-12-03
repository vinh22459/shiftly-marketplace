import { NextRequest, NextResponse } from 'next/server';
import { loginAction } from '../../../(frontend)/actions';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const res = await loginAction({
      email: body.email,
      password: body.password,
      fallbackName: body.fallbackName,
    });
    return NextResponse.json(res, { status: res.ok ? 200 : 400 });
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON body không hợp lệ' }, { status: 400 });
  }
}