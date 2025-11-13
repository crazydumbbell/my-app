import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { name, email } = await request.json();
    console.log('📝 Received data:', { name, email });

    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    // 노션 API 설정
    const NOTION_API_KEY = process.env.NOTION_API_KEY;
    const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID;

    console.log('🔑 API Key exists:', !!NOTION_API_KEY);
    console.log('🗄️ Database ID exists:', !!NOTION_DATABASE_ID);
    console.log('🗄️ Database ID:', NOTION_DATABASE_ID);

    if (!NOTION_API_KEY || !NOTION_DATABASE_ID) {
      console.error('❌ Notion API credentials not configured');
      return NextResponse.json({ 
        success: false, 
        message: 'Notion API credentials not configured',
        debug: {
          hasApiKey: !!NOTION_API_KEY,
          hasDatabaseId: !!NOTION_DATABASE_ID
        }
      }, { status: 500 });
    }

    // 노션 API 호출
    console.log('🚀 Calling Notion API...');
    
    const notionPayload = {
      parent: {
        database_id: NOTION_DATABASE_ID,
      },
      properties: {
        '이름': {
          title: [
            {
              text: {
                content: name,
              },
            },
          ],
        },
        '이메일': {
          email: email,
        },
      },
    };

    console.log('📦 Notion payload:', JSON.stringify(notionPayload, null, 2));

    const response = await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${NOTION_API_KEY}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28',
      },
      body: JSON.stringify(notionPayload),
    });

    console.log('📡 Notion API response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Notion API error:', JSON.stringify(errorData, null, 2));
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to create Notion page',
        details: errorData 
      }, { status: 500 });
    }

    const responseData = await response.json();
    console.log('✅ Successfully created Notion page:', responseData.id);

    return NextResponse.json({ success: true, message: 'Contact information submitted successfully' });
  } catch (error) {
    console.error('Error submitting contact:', error);
    return NextResponse.json(
      { error: 'Failed to submit contact information' },
      { status: 500 }
    );
  }
}

