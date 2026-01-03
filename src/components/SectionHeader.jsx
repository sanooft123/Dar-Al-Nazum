const SectionHeader = ({ title, subtitle, center = false, light = false }) => (
  <div className={`mb-12 ${center ? 'text-center' : ''}`}>
    {title && (
      <span className={`text-sm font-bold tracking-widest uppercase mb-2 block ${light ? 'text-red-200' : 'text-red-700'}`}>
        {title}
      </span>
    )}
    <h2 className={`text-3xl md:text-5xl font-bold leading-tight ${light ? 'text-white' : 'text-slate-900'}`}>
      {subtitle}
    </h2>
  </div>
);

export default SectionHeader;
