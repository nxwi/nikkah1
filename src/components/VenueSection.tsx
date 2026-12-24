export default function VenueSection() {
  return (
    <section className="py-space-lg text-center" id="sanctuary-venue">
      <span className="font-label-regal text-label-regal text-secondary tracking-[0.2em] uppercase">
        Chapter VI
      </span>
      <h2 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mt-1">
        The Sanctuary &amp; Venue
      </h2>
      <div className="w-12 h-[1px] bg-primary-container mx-auto mt-3 mb-6" />

      {/* Architectural Illustration */}
      <div className="deckled-paper hairline-frame p-2 rounded-lg mb-6 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Architectural palace courtyard illustration with brass urlis and carved arches"
          className="w-full h-auto rounded border border-outline-variant/30 object-cover"
          src="https://lh3.googleusercontent.com/aida/AEtjO1XkEbl5NADZ30Z-Prgj6q47qfo2E9NB5GQKDIXS8QpRDBHniqy7SFN7FQ5N9K37JVLg8tRTrZqeTzEP8k8mJ08fUHFAwIsYy8DHQ_Ty6NT4a_DeOm_5MNBDmw-Tb3GQalWC5eiV4HOSlftyM8mizI11Y1WcCMDRQoNRovRTSI6lS0hcYJH3mnfuMU5hVSEPRtygGBQYefRSjt1xmWC_-OoveNILiwWcNtzwyuGrjTdKOk2h_9mctKsmjwLT"
        />
        <div className="py-2 text-center">
          <p className="font-label-regal text-label-regal text-primary tracking-widest uppercase">
            The Heritage Nalukettu Pavilion
          </p>
        </div>
      </div>

      <div className="bg-surface-container-low p-5 rounded-lg hairline-frame text-left space-y-3">
        <div>
          <span className="font-label-regal text-label-regal text-secondary tracking-widest uppercase block">
            Location
          </span>
          <h3 className="font-headline-sm text-base text-on-surface">
            The Grand Malabar Palace Gardens
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Bypass Road, Kozhikode, Kerala 673014
          </p>
        </div>

        <div className="border-t border-outline-variant/30 pt-3">
          <span className="font-label-regal text-label-regal text-secondary tracking-widest uppercase block mb-1">
            Transit Directives
          </span>
          <ul className="font-body-sm text-body-sm text-on-surface-variant space-y-1">
            <li>• Calicut International Airport (CCJ): 24 km</li>
            <li>• Kozhikode Railway Station: 7.5 km</li>
            <li>• Valet service available at the Main Royal Archway</li>
          </ul>
        </div>

        <div className="pt-2">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Kozhikode+Kerala+Grand+Palace+Gardens"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 btn-royal-gold rounded font-label-regal text-label-regal tracking-widest flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95"
          >
            <span className="material-symbols-outlined text-[16px]">
              location_on
            </span>
            <span>VIEW LOCATION / GOOGLE MAPS</span>
          </a>
        </div>
      </div>
    </section>
  );
}
