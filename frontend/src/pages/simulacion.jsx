import React from 'react'
import DeviceLayout from "./DeviceLayout";

const simulacion = () => {
  return (
    <div>
         <main className="flex-1 flex items-center justify-center py-24 bg-gray-50">
          <div className="w-full max-w-6xl flex justify-center">
            <DeviceLayout />
          </div>
        </main>
    </div>
  )
}

export default simulacion
