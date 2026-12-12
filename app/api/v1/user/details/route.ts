import { NextResponse } from "next/server";

export function GET(){
    return NextResponse.json({
        username:"Surajit Debnath",
        email:"surajit9830debnath@gmail.com"
    })
}