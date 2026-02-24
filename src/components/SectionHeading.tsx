interface Props {
  title: string;
  subtitle?: string;
}

const SectionHeading = ({ title, subtitle }: Props) => (
  <div className="text-center mb-12">
    <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
      <span className="text-gradient">{title}</span>
    </h2>
    {subtitle && <p className="text-muted-foreground max-w-lg mx-auto">{subtitle}</p>}
    <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-primary" />
  </div>
);

export default SectionHeading;
