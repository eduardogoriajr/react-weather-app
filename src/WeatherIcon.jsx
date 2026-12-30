function WeatherIcon({ type }) {
  const svgProps = {
    className: 'weather-icon',
    viewBox: '0 0 48 48',
    'aria-hidden': 'true',
  };

  if (type === 'clear') {
    return (
      <svg {...svgProps}>
        <circle cx="24" cy="24" r="16" fill="#f59e0b" opacity="0.16" />
        <circle cx="24" cy="24" r="10" fill="#f59e0b" />
      </svg>
    );
  }

  if (type === 'partly-cloudy') {
    return (
      <svg {...svgProps}>
        <circle cx="31" cy="17" r="8" fill="#f59e0b" />
        <circle cx="17" cy="23" r="8" fill="#94a3b8" />
        <circle cx="27" cy="25" r="7" fill="#94a3b8" />
        <rect x="8" y="24" width="28" height="12" rx="6" fill="#94a3b8" />
      </svg>
    );
  }

  if (type === 'cloudy') {
    return (
      <svg {...svgProps}>
        <circle cx="25" cy="18" r="6.5" fill="#cbd5e1" />
        <circle cx="33" cy="20" r="5" fill="#cbd5e1" />
        <rect x="16" y="19" width="24" height="10" rx="5" fill="#cbd5e1" />
        <circle cx="17" cy="24" r="8" fill="#94a3b8" />
        <circle cx="27" cy="26" r="7" fill="#94a3b8" />
        <rect x="8" y="25" width="28" height="12" rx="6" fill="#94a3b8" />
      </svg>
    );
  }

  if (type === 'fog') {
    return (
      <svg {...svgProps}>
        <rect x="10" y="16" width="28" height="3.5" rx="1.75" fill="#94a3b8" opacity="0.55" />
        <rect x="6" y="23" width="36" height="3.5" rx="1.75" fill="#94a3b8" opacity="0.8" />
        <rect x="12" y="30" width="24" height="3.5" rx="1.75" fill="#94a3b8" opacity="0.45" />
      </svg>
    );
  }

  if (type === 'rain') {
    return (
      <svg {...svgProps}>
        <circle cx="19" cy="18" r="7.5" fill="#64748b" />
        <circle cx="29" cy="20" r="6.5" fill="#64748b" />
        <rect x="10" y="19" width="28" height="11" rx="5.5" fill="#64748b" />
        <line x1="17" y1="34" x2="15" y2="40" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="24" y1="34" x2="22" y2="40" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="31" y1="34" x2="29" y2="40" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'snow') {
    return (
      <svg {...svgProps}>
        <circle cx="19" cy="18" r="7.5" fill="#94a3b8" />
        <circle cx="29" cy="20" r="6.5" fill="#94a3b8" />
        <rect x="10" y="19" width="28" height="11" rx="5.5" fill="#94a3b8" />
        <circle cx="16" cy="36" r="2" fill="#0284c7" />
        <circle cx="24" cy="39" r="2" fill="#0284c7" />
        <circle cx="32" cy="36" r="2" fill="#0284c7" />
      </svg>
    );
  }

  if (type === 'storm') {
    return (
      <svg {...svgProps}>
        <circle cx="19" cy="17" r="7.5" fill="#475569" />
        <circle cx="29" cy="19" r="6.5" fill="#475569" />
        <rect x="10" y="18" width="28" height="11" rx="5.5" fill="#475569" />
        <polygon points="25,29 19,37 24,37 22,44 30,34 25,34" fill="#f59e0b" />
      </svg>
    );
  }

  return (
    <svg {...svgProps}>
      <circle cx="24" cy="24" r="10" fill="#e4e4e7" />
      <circle cx="24" cy="24" r="4" fill="#71717a" />
    </svg>
  );
}

export default WeatherIcon;
