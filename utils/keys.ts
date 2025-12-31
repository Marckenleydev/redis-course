export const getKeyName =(...args: string[])=>{
    return `bites:${args.join(":")}` ;

}

export const restaurantkeyById =(id: string)=>{
   return getKeyName("restaurants", id)

}