import { NextRequest, NextResponse } from 'next/server';

// Notion API 연결 테스트 엔드포인트
export async function GET(request: NextRequest) {
  try {
    const NOTION_API_KEY = process.env.NOTION_API_KEY;
    const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID;

    console.log('🔍 환경변수 체크:');
    console.log('  - API Key:', NOTION_API_KEY ? `${NOTION_API_KEY.substring(0, 10)}...` : 'undefined');
    console.log('  - Database ID:', NOTION_DATABASE_ID || 'undefined');

    if (!NOTION_API_KEY || !NOTION_DATABASE_ID) {
      return NextResponse.json({
        success: false,
        error: 'Environment variables not set',
        details: {
          hasApiKey: !!NOTION_API_KEY,
          hasDatabaseId: !!NOTION_DATABASE_ID,
        }
      }, { status: 500 });
    }

    // 1단계: 데이터베이스 정보 가져오기
    console.log('📊 1단계: 데이터베이스 정보 조회 중...');
    const dbResponse = await fetch(`https://api.notion.com/v1/databases/${NOTION_DATABASE_ID}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${NOTION_API_KEY}`,
        'Notion-Version': '2022-06-28',
      },
    });

    if (!dbResponse.ok) {
      const error = await dbResponse.json();
      console.error('❌ 데이터베이스 조회 실패:', error);
      return NextResponse.json({
        success: false,
        error: 'Failed to fetch database',
        status: dbResponse.status,
        details: error,
      }, { status: 500 });
    }

    const dbData = await dbResponse.json();
    console.log('✅ 데이터베이스 조회 성공!');
    console.log('📝 데이터베이스 속성:', Object.keys(dbData.properties));

    // 2단계: 테스트 데이터 추가
    console.log('📝 2단계: 테스트 데이터 추가 중...');
    
    const testPayload = {
      parent: {
        database_id: NOTION_DATABASE_ID,
      },
      properties: {
        '이름': {
          title: [
            {
              text: {
                content: '테스트 이름',
              },
            },
          ],
        },
        '이메일': {
          email: 'test@example.com',
        },
      },
    };

    console.log('📦 전송 데이터:', JSON.stringify(testPayload, null, 2));

    const createResponse = await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${NOTION_API_KEY}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28',
      },
      body: JSON.stringify(testPayload),
    });

    if (!createResponse.ok) {
      const error = await createResponse.json();
      console.error('❌ 페이지 생성 실패:', error);
      return NextResponse.json({
        success: false,
        error: 'Failed to create page',
        status: createResponse.status,
        details: error,
        databaseProperties: Object.keys(dbData.properties),
      }, { status: 500 });
    }

    const pageData = await createResponse.json();
    console.log('✅ 테스트 페이지 생성 성공!');
    console.log('🆔 페이지 ID:', pageData.id);

    return NextResponse.json({
      success: true,
      message: 'Notion API 연결 성공!',
      database: {
        id: dbData.id,
        title: dbData.title,
        properties: Object.keys(dbData.properties),
      },
      testPage: {
        id: pageData.id,
        url: pageData.url,
      },
    });

  } catch (error) {
    console.error('❌ 오류 발생:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 });
  }
}

