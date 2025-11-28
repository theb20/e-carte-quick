import { useState } from "react";
import { motion } from "framer-motion";
import { QRCodeCanvas } from "qrcode.react";

import "./App.css";

export default function ReviewCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black/90 p-10">

      <div 
        className="rounded-4xl h-[600px] w-[400px] shadow-[0px_10px_40px_rgba(0,0,0,0.15)] overflow-hidden relative bg-white " 
        style={{ perspective: "1000px" }}
      >

        {/* Zone rouge tapable */}
        <motion.div
          onClick={() => setFlipped(!flipped)}
          className="relative z-10 rounded-4xl h-[500px] w-full mx-auto cursor-pointer"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          style={{ transformStyle: "preserve-3d" }}
        >

          {/* RECTO */}
          <motion.div
            className="bg-[#d80022] overflow-hidden relative flex justify-between flex-col items-center z-10 rounded-4xl h-full w-full"
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* header */}
            <span className="flex items-center w-full justify-between p-8">
              <div className="w-[80px]  h-[80px] flex gap-0 items-center justify-center">
                  <img src="/logos/logo.png" className="w-full p-0 m-0" alt="logo" />
                  <h1 className="text-white text-xl font-[900] p-0 m-0 -ml-5">uick</h1>
              </div>
              <div className="flex items-center justify-center">
                  <p className="text-white text-center text-sm font-semibold">
                    Touche <span className="font-normal opacity-80">moi</span> 
                  </p>
                  <div className="flex items-center w-[30px] justify-center ml-1 pb-2">
                    <img src="/icons/rotate.svg" className="w-full" alt="rotate" />
                  </div>
              </div>
            </span>

              <h2 className="text-white text-center mb-3 text-4xl font-semibold">
                Scan <span className="font-normal opacity-80">moi</span> 
              </h2>

            {/* body */}
            <div className="bg-white rounded-4xl w-[300px] px-8 py-6 m-5 flex flex-col items-center justify-center z-100"
             style={{
              backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.81), rgba(255, 255, 255, 0.9)), url(/wall.png)`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            >
              
              <QRCodeCanvas
              value={import.meta.env.VITE_QR_CODE_VALUE_NPS}
              size={Number(import.meta.env.VITE_QR_CODE_SIZE) || 150}
              bgColor="#ffffffff"              
              fgColor="#000000ff"             
              level="H"                    
            />
            <motion.a
              href={import.meta.env.VITE_QR_CODE_VALUE_NPS}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-black text-white hover:bg-gray-800"
              whileHover={{ scale: 1.05 }}
            >
              Suivre le lien
            </motion.a>
            </div>

            {/* encoche animée */}
            <motion.span
              className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[22px] border-r-[52px] border-b-[50px] border-l-transparent border-r-transparent border-b-[#d80022] z-20 rotate-95"
              initial={{ scale: 0, y: 10, opacity: 0 }}
              animate={{ scale: 1, y: 10, opacity: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          </motion.div>

          {/* VERSO */}
          <motion.div
            className="absolute bg-[#d80022] inset-0 rounded-4xl overflow-hidden shadow-md flex flex-col items-center justify-between"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
           
            {/* header */}
            <span className="flex w-full items-center justify-between p-8">
                 <div className="w-[80px]  h-[80px] flex gap-0 items-center justify-center">
                  <img src="/logos/logo.png" className="w-full p-0 m-0" alt="logo" />
                  <h1 className="text-white text-xl font-[900] p-0 m-0 -ml-5">uick</h1>
              </div>
                
                <div className="flex items-center justify-center">
                  <p className="text-white text-center text-sm font-semibold">
                    Touche <span className="font-normal opacity-80">moi</span> 
                  </p>
                  <div className="flex items-center w-[30px] justify-center ml-1 pb-2">
                    <img src="/icons/rotate.svg" className="w-full" alt="rotate" />
                  </div>
                </div>
            </span>
              <h2 className="text-white text-center mb-3 text-4xl font-semibold">
                Scan <span className="font-normal opacity-80">moi</span> 
              </h2>
            {/* body */}
            <div className="bg-white rounded-4xl w-[300px] px-8 py-6 m-5 flex flex-col items-center justify-center z-100" 
            style={{
              backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.81), rgba(255, 255, 255, 0.9)), url(/wall.png)`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            >
              
              <QRCodeCanvas
              value={import.meta.env.VITE_QR_CODE_VALUE_GOOGLE}
              size={Number(import.meta.env.VITE_QR_CODE_SIZE) || 150}
              bgColor="transparent"              
              fgColor="#000000ff"             
              level="H"                    
            />
            <motion.a
              href={import.meta.env.VITE_QR_CODE_VALUE_GOOGLE}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#d80022] text-white hover:bg-[#d80022]"
              whileHover={{ scale: 1.05 }}
            >
              Suivre le lien
            </motion.a>
            </div>

            {/* encoche animée */}
            <motion.span
              className="absolute -bottom-15 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[22px] border-r-[52px] border-b-[50px] border-l-transparent border-r-transparent border-b-[#d80022] z-200 rotate-95"
              initial={{ scale: 0, y: 10, opacity: 0 }}
              animate={{ scale: 1, y: 10, opacity: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />

          </motion.div>
          

        </motion.div>

        <div className="py-4 px-6 flex items-center justify-between">
          {flipped && (
            <p className="text-[20px] leading-[0.9] font-light">
              Partage ton<br />
              <span className="text-5xl font-normal leading-[0.85]">opinion</span>
            </p>
          )}
          {!flipped && (
              <p className="text-[20px] leading-[0.9] font-light">
                Partage ton<br />
                <span className="text-5xl font-normal leading-[0.85]">opinion</span>
              </p>
          )}

          <div className=" flex items-center justify-center gap-4">
            {flipped && (
              <h2 className="text-black flex items-center justify-center text-3xl font-[600] p-0 mb-2">
                    <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 48 48"
                className="w-12 h-12 cursor-pointer"
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              >
                <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
                <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
                <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
                <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
                    </motion.svg>oogle
              </h2>
            )}

            {!flipped && (
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <svg  
                  viewBox="0 0 200 200"
                  className="w-16 h-16 cursor-pointer"
                >
                  {/* Forme principale - Badge hexagonal */}
                  <motion.path
                    d="M100 20 L170 60 L170 140 L100 180 L30 140 L30 60 Z"
                    fill="#1e293b"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Accent subtil */}
                  <motion.path
                    d="M100 30 L160 65 L160 135 L100 170 L40 135 L40 65 Z"
                    fill="#334155"
                    animate={{ opacity: [0.8, 1, 0.8] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />

                  {/* Lettres NPS */}
                  <text
                    x="100"
                    y="115"
                    fontSize="44"
                    fontWeight="700"
                    fill="#ffffff"
                    textAnchor="middle"
                    fontFamily="system-ui, -apple-system, sans-serif"
                  >
                    NPS
                  </text>

                  {/* Petit accent décoratif minimaliste */}
                  <motion.circle
                    cx="100"
                    cy="50"
                    r="4"
                    fill="#3b82f6"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </svg>
              </motion.div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}