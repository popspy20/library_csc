import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const news = await prisma.news.findMany({
      orderBy: { created_at: 'desc' }
    })
    return NextResponse.json(news)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch news' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, content, image_url } = await request.json()
    
    const news = await prisma.news.create({
      data: {
        title,
        content,
        image_url: image_url || null
      }
    })
    
    return NextResponse.json(news, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create news' },
      { status: 500 }
    )
  }
}
