const SectionHeading = ({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) => {
  return (
    <div className="mb-9 text-center">
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.35em] text-caramel">
        {eyebrow}
      </p>
      <h2 className="font-heading text-3xl font-bold text-espresso md:text-4xl">
        {title}
      </h2>
      <div className="mx-auto mt-4 h-px w-20 bg-caramel" />
    </div>
  );
};

export default SectionHeading;
