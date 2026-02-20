import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const settings = await prisma.setting.findMany()
    return NextResponse.json(settings)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { key, value } = await request.json()
    
    const setting = await prisma.setting.create({
      data: {
        key,
        value
      }
    })
    
    return NextResponse.json(setting, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create setting' },
      { status: 500 }
    )
  }
}
