const footerNavigation = [
  { name: 'Videos', href: '#videos' },
  { name: 'Get Featured', href: '#get-featured' },
  { name: 'Rigs for Sale', href: '#rigs-for-sale' },
  { name: 'Sell Your Rig', href: '#sell-your-rig' },
  { name: 'Skoolie Support', href: '#skoolie-support' },
  { name: 'About', href: '#about' },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
        <div className="flex justify-center space-x-6 md:order-2">
          {footerNavigation.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              {item.name}
            </button>
          ))}
        </div>
        <div className="mt-8 md:order-1 md:mt-0">
          <p className="text-center text-sm leading-5 text-gray-400">
            &copy; {new Date().getFullYear()} Mobile Dwellings. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
