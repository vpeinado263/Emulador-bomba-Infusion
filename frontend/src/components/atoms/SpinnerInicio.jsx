
const SpinnerInicio = () => {
  return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white">
        {/* Logo */}
        <div className="mb-8">
          <div className="w-20 h-20 rounded-full border-8 border-gray-100 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-medical-blue border-t-transparent rounded-full animate-spin-slow"></div>
          </div>
        </div>
  
        {/* Textos */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          <span className="text-medical-blue">Enfermería</span>{' '}
          <span className="text-gray-800">UTI</span>
        </h1>
        
        <div className="flex items-center mb-8">
          <div className="w-16 h-px bg-gray-300"></div>
          <span className="mx-4 text-gray-500 font-medium">Simulador Educativo</span>
          <div className="w-16 h-px bg-gray-300"></div>
        </div>
       
        {/* Mensaje sutil */}
        <p className="text-gray-500 text-sm animate-pulse">
          Preparando experiencia educativa...
        </p>
      </div>
    );
};

export default SpinnerInicio;