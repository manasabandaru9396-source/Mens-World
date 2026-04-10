import { NextResponse } from 'next/server';
import { getAdminByEmail } from '../../../../lib/db';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    
    const admin = await getAdminByEmail(email);
    
    if (admin && admin.password === password) {
      // In a real app, we would use bcrypt and generate a JWT
      return NextResponse.json({ success: true, user: { email: admin.email, role: admin.role } });
    }
    
    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
}
