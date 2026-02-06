import FluidDrop from "@/components/molecules/FluidDrop";

const FluidIndicators = () => {
  return (
    <div className="flex space-x-40">
      <FluidDrop active={true} />
      <FluidDrop active={true} /> 
    </div>
  );
};

export default FluidIndicators;
