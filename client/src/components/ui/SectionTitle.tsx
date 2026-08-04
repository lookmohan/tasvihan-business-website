interface SectionTitleProps {
  badge: string;
  title: string;
  subtitle: string;
}

const SectionTitle = ({
  badge,
  title,
  subtitle,
}: SectionTitleProps) => {
  return (
    <div className="text-center max-w-3xl mx-auto">

      <span className="inline-block bg-blue-100 text-blue-700 rounded-full px-5 py-2 font-semibold text-sm">

        {badge}

      </span>

      <h2 className="mt-6 text-4xl lg:text-5xl font-bold text-slate-900">

        {title}

      </h2>

      <p className="mt-6 text-lg text-slate-600 leading-8">

        {subtitle}

      </p>

    </div>
  );
};

export default SectionTitle;