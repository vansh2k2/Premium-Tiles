export const PartnerMarquee = () => {
  const partners = [
    "HILTON", "MARRIOTT", "RADISSON", "TAJ HOTELS", "OBEROI", "HYATT", "DLF", 
    "HILTON", "MARRIOTT", "RADISSON", "TAJ HOTELS", "OBEROI", "HYATT", "DLF"
  ];

  return (
    <div className="py-20 bg-gray-50 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10" />
      
      <div className="flex w-max animate-marquee space-x-16">
        {partners.map((partner, index) => (
          <div key={index} className="text-3xl font-display font-bold text-gray-300 hover:text-[#0B2C4D] transition-colors cursor-default">
            {partner}
          </div>
        ))}
      </div>
    </div>
  );
};
