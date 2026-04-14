import React from 'react'

const Input = ({ register ,name , rules , label , error , ...props }) => {
  return (
     <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-300 ml-1">
              {label}
            </label>
            <input
             {...register(name , rules)}
             {...props}
              // type="text"
              // placeholder="John Doe"
              className="w-full bg-[#121214] border border-[#27272a] text-zinc-100 placeholder:text-zinc-600 rounded-xl px-4 py-3 text-sm focus:border-[#00a78e] focus:ring-1 focus:ring-[#00a78e] outline-none transition-all"
            />
            {error && <p className='mt-1 text-xs font-medium text-rose-300 drop-shadow-[0_0_5px_rgba(225,29,72,0.5)]' >{error.message}</p>}
          </div>
  )
}

export default Input
