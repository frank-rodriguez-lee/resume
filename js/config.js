/* ==========================================================================
   Frank Rodriguez Lee — Site configuration
   Edit this file to switch on optional integrations. No build step needed.
   ========================================================================== */

window.FRL_CONFIG = {
    /**
     * Calendly scheduling link.
     *
     * Points to the public profile so visitors can choose an event type.
     * Replace it with a specific event URL (e.g. .../30min) to send visitors
     * straight to a particular session. Leave it empty ('') to fall back to
     * the contact form with a prefilled message.
     */
    calendlyUrl: 'https://calendly.com/frank-rodriguez-lee',

    /** Message used when the visitor clicks "Agendar" without a Calendly URL. */
    bookingPrefill: {
        es: 'Hola Frank, me gustaría agendar una sesión de asesoría. Contexto: ',
        en: 'Hi Frank, I would like to book an advisory session. Context: '
    }
};
