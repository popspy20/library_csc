import { NextRequest, NextResponse } from 'next/server'
import { writeFile } from 'fs/promises'
import { join } from 'path'

export async function POST(request: NextRequest) {
  try {
    const data = await request.formData()
    const file: File | null = data.get('file') as unknown as File

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // Create a unique filename to avoid conflicts
    const timestamp = Date.now()
    const originalName = file.name.split('.').slice(0, -1).join('.')
    const extension = file.name.split('.').pop()
    const filename = `${originalName}-${timestamp}.${extension}`

    // Save file to public/uploads/slides directory
    const path = join(process.cwd(), 'public', 'uploads', 'slides', filename)
    await writeFile(path, buffer)

    // Return the public URL
    const imageUrl = `/uploads/slides/${filename}`

    return NextResponse.json({ imageUrl })
  } catch (error) {
    console.error('Error uploading file:', error)
    return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 })
  }
}
