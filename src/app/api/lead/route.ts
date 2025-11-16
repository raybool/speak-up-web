import { NextRequest, NextResponse } from 'next/server';

export interface LeadFormData {
  name: string;
  email: string;
  telegram?: string;
  level?: string;
  message?: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: LeadFormData = await request.json();

    if (!body.name || !body.email) {
      return NextResponse.json(
        { success: false, message: 'Имя и email обязательны для заполнения' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: 'Некорректный формат email' },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.N8N_WEBHOOK_URL;

    if (!webhookUrl) {
      console.error('N8N_WEBHOOK_URL не настроен');
      return NextResponse.json(
        { success: false, message: 'Ошибка конфигурации сервера' },
        { status: 500 }
      );
    }

    const payload = {
      name: body.name.trim(),
      email: body.email.trim(),
      telegram: body.telegram?.trim() || '',
      level: body.level || '',
      message: body.message?.trim() || '',
      createdAt: new Date().toISOString(),
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error('Ошибка при отправке в n8n:', response.status, response.statusText);
      return NextResponse.json(
        { success: false, message: 'Ошибка отправки заявки' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Ошибка обработки заявки:', error);
    return NextResponse.json(
      { success: false, message: 'Ошибка отправки заявки' },
      { status: 500 }
    );
  }
}

