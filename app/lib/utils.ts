import type { ClassValue } from "clsx";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";


export function formatSize(bytes:number):string{

    if(bytes===0) return `0 Bytes`;

    const k = 1024;

    const sizes = ['Bytes' , 'KB','MB','GB','TB'];

    const exponentialIndex : number = Math.floor(Math.log(bytes)/Math.log(k));


    return parseFloat((bytes/Math.pow(k,exponentialIndex)).toFixed(2))+' '+sizes[exponentialIndex]

}


export const generateUUID = ()=>{
    return crypto.randomUUID()
}



export const cn=(...inputs:ClassValue[])=>{
    return twMerge(clsx(inputs))
}