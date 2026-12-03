import { NextRequest, NextResponse } from 'next/server';
import { createJobAction, getMarketplaceSessionAction } from '../../(frontend)/actions';

export async function GET() {
  const session = await getMarketplaceSessionAction();
  if (!session.ok) {
    return NextResponse.json(session, { status: 400 });
  }
  return NextResponse.json({
    ok: true,
    data: session.data?.approvedJobs ?? [],
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const res = await createJobAction(body);
    return NextResponse.json(res, { status: res.ok ? 200 : 400 });
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON body không hợp lệ' }, { status: 400 });
  }
}