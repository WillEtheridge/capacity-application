import { NextResponse } from 'next/server';

export async function GET(request) {
  // Redirect to our custom prize page with better autoplay control
  const { origin } = new URL(request.url);
  return NextResponse.redirect(`${origin}/prize`);
}