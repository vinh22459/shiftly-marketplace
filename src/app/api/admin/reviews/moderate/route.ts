import { NextRequest, NextResponse } from 'next/server';
import { updateReviewAction } from '../../../../(frontend)/actions';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (!body.reviewId) {
      return NextResponse.json(
        { ok: false, error: 'Thiếu reviewId' },
        { status: 400 },
      );
    }

    if (body.action === 'delete') {
      const res = await updateReviewAction({
        reviewId: body.reviewId,
        action: 'delete',
      });
      return NextResponse.json(res, { status: res.ok ? 200 : 400 });
    }

    if (!['visible', 'hidden'].includes(body.visibility)) {
      return NextResponse.json(
        { ok: false, error: 'visibility không hợp lệ (visible | hidden) hoặc action: "delete"' },
        { status: 400 },
      );
    }

    const res = await updateReviewAction({
      reviewId: body.reviewId,
      visibility: body.visibility,
    });

    return NextResponse.json(res, { status: res.ok ? 200 : 400 });
  } catch {
    return NextResponse.json({ ok: false, error: 'JSON body không hợp lệ' }, { status: 400 });
  }
}