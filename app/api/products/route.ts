// app/api/products/route.ts
import { db } from '@/lib/db';
import { products } from '@/db/schema';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '6');
    const category = searchParams.get('category');
    
    const offset = (page - 1) * limit;
    
    // Получаем все продукты
    let allProducts = await db.select().from(products);
    
    // Фильтруем по категории
    if (category && category !== 'all') {
      allProducts = allProducts.filter(p => p.category === category);
    }
    
    // Пагинация
    const total = allProducts.length;
    const paginatedProducts = allProducts.slice(offset, offset + limit);
    
    return NextResponse.json({
      products: paginatedProducts,
      total: total,
      page: page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products', products: [], total: 0, page: 1, totalPages: 1 },
      { status: 500 }
    );
  }
}