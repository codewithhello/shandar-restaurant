import React from 'react'

const Footer = () => {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-8 text-center text-xs text-zinc-500">
      <div className="max-w-5xl mx-auto px-4 space-y-2">
        <p className="font-semibold text-zinc-700">Shandar Kitchen</p>
        <p>Masangalli, Kathmandu, Nepal | Phone: +977-1-4240000</p>
        <p>Open Sunday - Friday (10:00 AM - 10:00 PM) | Saturday (11:00 AM - 9:00 PM)</p>
        <p className="pt-2 text-[10px]">© {new Date().getFullYear()} Shandar Kitchen. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
