import { NextRequest, NextResponse } from 'next/server';
import { signupAction } from '../../../(frontend)/actions';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const res = await signupAction({
      name: body.name,
      email: body.email,
      password: body.password,
      role: body.role || 'student',
      school: body.school,
      major: body.major,
      companyName: body.companyName,
    });
    return NextResponse.json(res, { status: res.ok ? 200 : 400 });
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON body không hợp lệ' }, { status: 400 });
  }
}