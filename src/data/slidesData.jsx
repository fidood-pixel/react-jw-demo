/**
 * Hero slider configuration data.
 * Each slide contains its background image, content alignment, and text.
 */
export const slidesData = [
  {
    id: 0,
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000',
    badge: '2026 Excellence',
    heading: (
      <>
        POWERING <br /> <span className="text-outline-gradient">BRILLIANT</span> <br /> MINDS.
      </>
    ),
    description:
      'Demystifying the IT recruitment process with precision and reliability.',
    align: 'left',
    showCtas: true,
  },
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000',
    badge: null,
    heading: (
      <>
        SCALING <br /> <span className="text-outline-gradient">DIGITAL</span> <br /> TEAMS.
      </>
    ),
    description:
      'Empowering organizations with the knowledge to embark on rapid growth.',
    align: 'center',
    showCtas: false,
  },
];
