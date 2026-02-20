import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { slideOrders } = body

    if (!Array.isArray(slideOrders)) {
      return NextResponse.json(
        { error: 'Invalid slide orders format' },
        { status: 400 }
      )
    }

    // Update all slides in a transaction
    const updatePromises = slideOrders.map(({ id, sort_order }) =>
      prisma.slide.update({
        where: { id },
        data: { sort_order }
      })
    )

    await prisma.$transaction(updatePromises)

    return NextResponse.json({ message: 'Slides reordered successfully' })
  } catch (error) {
    console.error('Error reordering slides:', error)
    return NextResponse.json(
      { error: 'Failed to reorder slides' },
      { status: 500 }
    )
  }
}
