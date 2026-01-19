import express from 'express'
import mongoose from 'mongoose'

const employeeSchema = new mongoose.Schema({
    name:String,
    salary:Number,
    language:String,
    city:String,
    isManager:Boolean
})

export const  employee = mongoose.model("Employee",employeeSchema)