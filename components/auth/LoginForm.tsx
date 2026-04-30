'use client'

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { signIn } from "@/actions/auth.action";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";


export default function LoginForm() {
    const [ state, dispatch ] = useActionState(signIn, {
            success: '',
            errors: []
        })
    
        useEffect(() => {
            if(state.errors) {
                state.errors.forEach(message => {
                    toast.error(message)
                });
            }
        }, [state])

    return (
        <form action={dispatch} id="whoobe-t7qyk" className="w-120  justify-center items-center  shadow rounded-lg bg-white px-6 flex flex-col">
            <h2 className="text-2xl my-4">Login</h2>
            <div id="whoobe-h90kl" className="w-full p-2 justify-start flex flex-col">
                <div id="whoobe-7izhv" className=" flex flex-row">
                    <span id="whoobe-plfl9" className="z-highest rounded-l-lg w-10 h-10 flex justify-center items-center text-2xl text-gray-400 border border-r-0 border-gray-200">
                        <EnvelopeIcon width={25} />
                    </span>
                    <input className="border border-gray-200 rounded-r-lg outline-none focus:ring-1 ring-blue-400 w-full pl-1" id="" name="email" placeholder="email" />
                </div>

                <div id="whoobe-l6k6r" className="my-4 flex flex-row">
                    <span id="whoobe-4occ6" className="z-highest rounded-l-lg w-10 h-10 flex justify-center items-center text-2xl text-gray-400 border border-r-0 border-gray-200" >
                        <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" width="1em" height="1em" preserveAspectRatio="xMidYMid meet" viewBox="0 0 32 32" className="iconify iconify--carbon">
                            <path d="M21 2a8.998 8.998 0 0 0-8.612 11.612L2 24v6h6l10.388-10.388A9 9 0 1 0 21 2zm0 16a7.013 7.013 0 0 1-2.032-.302l-1.147-.348l-.847.847l-3.181 3.181L12.414 20L11 21.414l1.379 1.379l-1.586 1.586L9.414 23L8 24.414l1.379 1.379L7.172 28H4v-3.172l9.802-9.802l.848-.847l-.348-1.147A7 7 0 1 1 21 18z" fill="currentColor">
                            </path>
                            <circle cx="22" cy="10" r="2" fill="currentColor">
                            </circle>
                        </svg>
                    </span>
                    <input type="password" className="h-10 border border-gray-200 rounded-r-lg outline-none focus:ring-1 ring-blue-300 w-full pl-1" id="" name="password" placeholder="password" />
                </div>
                <button value="button" className="px-4 py-2 rounded bg-blue-800 text-white hover:bg-blue-800 my-4 w-full" id="whoobe-ibemp">Login</button>
            </div>
            <p className="block pb-5 w-full text-gray-600 text-sm">
                You don&apos;t have an account?  {' '}
                <Link className="underline" href={'/auth/register'}>Register</Link> or {' '}
                <Link className="underline" href={'/'}>Home</Link>
            </p>
        </form>
    )
}
