import { NextResponse } from 'next/server';
import { getMarketplaceSessionAction } from '../../(frontend)/actions';

export async function GET() {
  const res = await getMarketplaceSessionAction();
  return NextResponse.json(res, { status: res.ok ? 200 : 400 });
}