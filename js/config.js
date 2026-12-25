/* ==========================================================================
   Frank Rodriguez Lee — Site configuration
   Edit this file to switch on optional integrations. No build step needed.
   ========================================================================== */

window.FRL_CONFIG = {
    /**
     * Calendly scheduling link.
     *
     * Leave it empty ('') while there is no booking page: the "Agendar una
     * llamada" button then opens the contact form with a prefilled message.
     *
     * As soon as a real Calendly URL is available, paste it here, e.g.
     *   calendlyUrl: 'https://calendly.com/frank-rodriguez/30min'
     * The button will then open the Calendly popup (or a new tab if the
     * widget cannot load) and the "coming soon" note disappears.
     */
    calendlyUrl: '',

    /** Message used when the visitor clicks "Agendar" before Calendly exists. */
    bookingPrefill: {
        es: 'Hola Frank, me gustaría agendar una sesión de asesoría. Contexto: ',
        en: 'Hi Frank, I would like to book an advisory session. Context: '
    }
};
