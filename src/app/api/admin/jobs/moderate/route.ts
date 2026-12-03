import { NextRequest, NextResponse } from 'next/server';
import { moderateJobAction } from '../../../../(frontend)/actions';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.jobId || !['approved', 'rejected'].includes(body.status)) {
      return NextResponse.json(
        { ok: false, error: 'Thiếu jobId hoặc status không hợp lệ (approved | rejected)' },
        { status: 400 },
      );
    }

    const res = await moderateJobAction({
      jobId: body.jobId,
      status: body.status,
    });

    return NextResponse.json(res, { status: res.ok ? 200 : 400 });
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON body không hợp lệ' }, { status: 400 });
  }
}