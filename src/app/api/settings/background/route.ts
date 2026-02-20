import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    // Get background type
    const typeSetting = await prisma.setting.findUnique({
      where: { key: 'background_type' }
    })

    // Get background value
    const valueSetting = await prisma.setting.findUnique({
      where: { key: 'background_value' }
    })

    const type = typeSetting?.value || 'color'
    const value = valueSetting?.value || '#ffffff'

    return NextResponse.json({ type, value })
  } catch (error) {
    console.error('Error fetching background settings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch background settings' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { type, value } = await request.json()

    // Update or create background type setting
    await prisma.setting.upsert({
      where: { key: 'background_type' },
      update: { value: type },
      create: { key: 'background_type', value: type }
    })

    // Update or create background value setting
    await prisma.setting.upsert({
      where: { key: 'background_value' },
      update: { value },
      create: { key: 'background_value', value }
    })

    return NextResponse.json({ message: 'Background settings saved successfully' })
  } catch (error) {
    console.error('Error saving background settings:', error)
    return NextResponse.json(
      { error: 'Failed to save background settings' },
      { status: 500 }
    )
  }
}
