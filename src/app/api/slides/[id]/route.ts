import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const slide = await prisma.slide.findUnique({
      where: { id: parseInt(id) }
    })

    if (!slide) {
      return NextResponse.json(
        { error: 'Slide not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(slide)
  } catch (error) {
    console.error('Error fetching slide:', error)
    return NextResponse.json(
      { error: 'Failed to fetch slide' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { title, image_url, link_url, open_new_tab, sort_order, is_active } = body

    const slide = await prisma.slide.update({
      where: { id: parseInt(id) },
      data: {
        ...(title && { title }),
        ...(image_url && { image_url }),
        ...(link_url !== undefined && { link_url: link_url || null }),
        ...(open_new_tab !== undefined && { open_new_tab }),
        ...(sort_order !== undefined && { sort_order }),
        ...(is_active !== undefined && { is_active })
      }
    })

    return NextResponse.json(slide)
  } catch (error) {
    console.error('Error updating slide:', error)
    return NextResponse.json(
      { error: 'Failed to update slide' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await prisma.slide.delete({
      where: { id: parseInt(id) }
    })

    return NextResponse.json({ message: 'Slide deleted successfully' })
  } catch (error) {
    console.error('Error deleting slide:', error)
    return NextResponse.json(
      { error: 'Failed to delete slide' },
      { status: 500 }
    )
  }
}
