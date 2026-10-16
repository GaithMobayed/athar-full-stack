type SectionContainerProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
};

export default function SectionContainer({ id, children, className = "" }: SectionContainerProps) {
  return (
    <section id={id} className={`w-full ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-16">
        {children}
      </div>
    </section>
  );
}
