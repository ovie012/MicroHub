const ModuleLoader = ({ label = "Loading" }: { label?: string }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 animate-fade-in">
      <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin mb-4" />
      <p className="text-sm text-muted-foreground">{label}...</p>
    </div>
  );
};

export default ModuleLoader;
