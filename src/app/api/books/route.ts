import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const books = await prisma.book.findMany({
      orderBy: { created_at: 'desc' }
    })
    return NextResponse.json(books)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch books' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, cover_url, published_month, published_year } = await request.json()
    
    const book = await prisma.book.create({
      data: {
        title,
        cover_url: cover_url || null,
        published_month: published_month || 1,
        published_year: published_year || new Date().getFullYear()
      }
    })
    
    return NextResponse.json(book, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create book' },
      { status: 500 }
    )
  }
}
