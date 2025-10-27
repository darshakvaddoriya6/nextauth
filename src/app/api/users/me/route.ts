import { connect } from '@/dbConfig/dbConfig'
import { getDataFromToken } from '@/helpers/getDataFromToken'
import User from '@/models/userModel'
import { NextRequest, NextResponse } from 'next/server'
connect()

export async function POST(request: NextRequest) {
    try {
        const userId = getDataFromToken(request);
        const user = await User.findById(userId).select("-password");
        
        return NextResponse.json({ message: "User found", data: user });
    } catch (error: any) {
        return NextResponse.json({ 
            error: "Invalid or missing authentication token" 
        }, { status: 401 });
    }
}