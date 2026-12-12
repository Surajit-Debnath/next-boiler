import { NextRequest, NextResponse } from "next/server";
import {db} from "../../../../../src/prisma/db";


export async function POST(req:NextRequest){
    const data=await req.json();
    const response=await db.orm.public.User.create({
        username:data.username,
        password:data.password
    })
    return NextResponse.json({
        response,
        message:"Signup succesfully"
    })
}