import {z} from 'zod';

export const signUpSchema=z.object({
    name:z.string().min(2,"Name must be two characters"),
    email:z.string().email({message:"please enter a valid email"}),
    password:z.string().min(6,'password must be atleasrt 6 characters')
})

export type signUpForm=z.infer<typeof signUpSchema>