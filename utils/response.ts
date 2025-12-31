import type {Response} from 'express'

export const successResponse =(res:Response, data: any, message:string ="Success")=>{
    return res.status(200).json({success:true, data, message})


}

export const errorResponse =(res:Response, status:number , error:string )=>{
    return res.status(status).json({success:false, error})

}