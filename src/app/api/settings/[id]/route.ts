import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const setting = await prisma.setting.findUnique({
      where: { id: parseInt(params.id) }
    })
    
    if (!setting) {
      return NextResponse.json(
        { error: 'Setting not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(setting)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch setting' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { key, value } = await request.json()
    
    const setting = await prisma.setting.update({
      where: { id: parseInt(params.id) },
      data: {
        key,
        value
      }
    })
    
    return NextResponse.json(setting)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update setting' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.setting.delete({
      where: { id: parseInt(params.id) }
    })
    
    return NextResponse.json({ message: 'Setting deleted successfully' })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete setting' },
      { status: 500 }
    )
  }
}
