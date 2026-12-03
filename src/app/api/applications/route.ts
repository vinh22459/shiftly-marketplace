import { NextRequest, NextResponse } from 'next/server';
import { applyToJobAction } from '../../(frontend)/actions';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const res = await applyToJobAction({
      jobId: body.jobId,
      title: body.title,
      company: body.company,
      pay: body.pay,
      place: body.place,
      schedule: body.schedule,
      introduction: body.introduction ?? '',
      cvId: body.cvId,
      cvName: body.cvName,
      cvUrl: body.cvUrl,
    });
    return NextResponse.json(res, { status: res.ok ? 200 : 400 });
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON body không hợp lệ' }, { status: 400 });
  }
}