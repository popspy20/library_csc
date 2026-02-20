import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const slides = await prisma.slide.findMany({
      orderBy: [
        { sort_order: 'asc' },
        { created_at: 'desc' }
      ]
    })
    
    return NextResponse.json(slides)
  } catch (error) {
    console.error('Error fetching slides:', error)
    return NextResponse.json(
      { error: 'Failed to fetch slides' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, image_url, link_url, open_new_tab, sort_order } = body

    if (!image_url) {
      return NextResponse.json(
        { error: 'Image URL is required' },
        { status: 400 }
      )
    }

    const slide = await prisma.slide.create({
      data: {
        title: title || `สไลด์ #${Date.now()}`,
        image_url,
        link_url: link_url || null,
        open_new_tab: open_new_tab !== false,
        sort_order: sort_order || 0
      }
    })

    return NextResponse.json(slide, { status: 201 })
  } catch (error) {
    console.error('Error creating slide:', error)
    return NextResponse.json(
      { error: 'Failed to create slide' },
      { status: 500 }
    )
  }
}
