import React from 'react';
import { motion } from 'motion/react';

export default function WhatsAppButton() {
  const phoneNumber = "919871721814";
  const message = encodeURIComponent("Hello! I would like to make an inquiry about your MEP services.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white p-3.5 rounded-full shadow-2xl hover:bg-[#20ba5a] transition-all duration-300 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      aria-label="Inquire on WhatsApp"
    >
      {/* WhatsApp SVG Icon */}
      <svg
        className="w-6 h-6 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436.002 9.858-4.419 9.86-9.86.002-2.637-1.023-5.116-2.887-6.981-1.865-1.865-4.343-2.887-6.984-2.888-5.437 0-9.86 4.42-9.863 9.862-.001 1.662.435 3.284 1.262 4.723L1.878 22.14l4.769-1.251L6.647 19.15zM17.16 14.86c-.282-.141-1.666-.822-1.924-.916-.257-.094-.445-.141-.633.141-.188.282-.727.916-.891 1.101-.164.185-.328.207-.61.066-.282-.141-1.192-.44-2.27-1.402-.839-.748-1.405-1.672-1.57-1.954-.164-.282-.018-.435.122-.575.127-.126.282-.328.423-.493.141-.164.188-.282.282-.47.094-.188.047-.352-.023-.493-.071-.141-.633-1.527-.867-2.09-.228-.548-.479-.474-.658-.483-.17-.008-.364-.01-.559-.01-.195 0-.514.073-.784.37-.27.296-1.031 1.009-1.031 2.46s1.055 2.85 1.202 3.048c.147.197 2.077 3.172 5.031 4.449.702.304 1.251.485 1.68.621.706.224 1.348.193 1.856.117.567-.085 1.666-.68 1.9-.1.233-.548.233-.61 0-.164-.047-.07-.188-.212-.47-.141z" />
      </svg>
      
      {/* Label (Visible on desktop hover) */}
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-sm font-medium">
        WhatsApp Inquiry
      </span>
      
      {/* Notification badge / pulse */}
      <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-brand-500 border-2 border-white"></span>
      </span>
    </motion.a>
  );
}
