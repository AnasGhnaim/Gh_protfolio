interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="text-center mb-14">
      <h2 className="text-4xl md:text-5xl font-bold text-secondary">{title}</h2>

      <div className="border-t-4 border-secondary w-24 mx-auto mt-4 mb-6" />

      {subtitle && (
        <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
