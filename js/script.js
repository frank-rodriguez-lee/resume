/* ==========================================================================
   Frank Rodriguez Lee — Portfolio behaviour
   Vanilla JS. No build step, GitHub Pages friendly.
   ========================================================================== */

(() => {
    'use strict';

    const html = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const $ = (selector, scope = document) => scope.querySelector(selector);
    const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

    /* ----------------------------------------------------------------------
       1. Translations
       ---------------------------------------------------------------------- */
    const translations = {
        en: {
            meta: {
                title: 'Frank Rodriguez Lee — Senior Delivery Manager | Portfolio',
                description: 'Frank Rodriguez Lee — Senior Delivery Manager & Technical Programme Manager. Two decades of experience in large-scale data and software delivery. Advisory on delivery, data and cloud.'
            },
            nav: {
                about: 'About',
                experience: 'Career',
                education: 'Education',
                services: 'Advisory',
                contact: 'Contact',
                download: 'Download Resume',
                menu: 'Open menu',
                close: 'Close menu',
                lang_label: 'Language'
            },
            hero: {
                role: 'Senior Delivery Manager / Technical Programme Manager',
                name: 'Frank Rodriguez Lee',
                headline: 'Turning Data & Technology into Strategic Business Assets',
                description: 'Results-driven technology and data leader with two decades of experience designing, managing and maintaining large-scale data and software solutions. Expert in bridging business requirements with engineering execution and implementing robust cloud-based architectures.',
                cta_primary: 'View Experience',
                cta_secondary: 'Get in Touch',
                scroll: 'Scroll',
                scroll_aria: 'Scroll to highlights',
                alt: 'Portrait of Frank Rodriguez Lee'
            },
            a11y: {
                skip: 'Skip to content'
            },
            stats: {
                title: 'Career highlights',
                years: 'Years in data & technology leadership',
                professionals: 'IT professionals led across LATAM',
                budget: 'Largest programme budget owned',
                states: 'U.S. states reached by one product launch'
            },
            about: {
                eyebrow: 'About',
                title: 'Delivery leadership, engineered',
                subtitle: 'Two decades of turning complex data programmes into predictable delivery — across retail, utilities, finance, automotive and eCommerce.',
                p1: 'I am a results-driven technology and data leader with two decades of experience designing, managing and maintaining large-scale data and software solutions. My work sits at the intersection of business strategy and engineering execution: translating what the business needs into architectures, roadmaps and delivery cadences that hold up under pressure.',
                p2: 'I am passionate about evaluating processes, challenging legacy systems and establishing change management frameworks that turn raw data and technology into strategic assets. That means applying design thinking, building robust cloud architectures and coaching the teams who run them.',
                fact1: 'Bridges business requirements with engineering execution',
                fact2: 'Architects cloud-based data platforms on Azure and AWS',
                fact3: 'Leads change management, data governance and stewardship',
                industries_label: 'Industries',
                industries: 'Retail · Utilities · Finance · Automotive · eCommerce',
                strengths_title: 'What I focus on',
                s1_title: 'Delivery at scale',
                s1_text: 'Agile coaching, value stream mapping and PI Planning for portfolios of 150+ people.',
                s2_title: 'Data platforms that last',
                s2_text: 'ETL frameworks, warehouses and governed pipelines built for reuse, not one-off delivery.',
                s3_title: 'Cloud & integration architecture',
                s3_text: 'Azure and AWS designs connecting SAP, MuleSoft and Salesforce into a coherent whole.',
                s4_title: 'Change that sticks',
                s4_text: 'Operating models, stewardship and governance that outlive the programme that created them.',
                competencies_title: 'Core competencies',
                c1: 'Agile Methodologies',
                c2: 'Data Analysis',
                c3: 'Design Thinking',
                c4: 'Cloud Architecture',
                c5: 'Cross-Functional Leadership',
                c6: 'Change Management',
                c7: 'Programme & Delivery Management'
            },
            experience: {
                eyebrow: 'Career',
                title: 'Two decades of delivery',
                subtitle: 'From software engineering in Peru to leading cross-border data programmes across Europe and the Americas.',
                current: 'Current'
            },
            jobs: {
                ntt: {
                    period: 'June 2022 – Present',
                    role: 'Senior Delivery Manager',
                    company: 'NTT DATA Europe & Latam',
                    desc: [
                        'Managed the discovery, delivery and scaling of complex data integration programmes (SAP / MuleSoft / Salesforce) across North American and European markets.',
                        'Led cross-functional platform teams of 40+ architects, developers and analysts, improving delivery performance by 25% using Agile practices.',
                        'Designed ETL infrastructure frameworks with test-driven, maintainable and reusable pipelines.',
                        'Established change management for data inputs, stewardship, access controls and new system implementations.'
                    ]
                },
                telefonica: {
                    period: 'May 2018 – June 2022',
                    role: 'Programme Manager / Solution Train Engineer',
                    company: 'Telefónica',
                    desc: [
                        'Led solution delivery and technical transformation for Digital Channels across LATAM, managing up to 150 IT professionals.',
                        'Defined value stream mapping for digital channels and integrated cloud technologies to modernise data storage and business APIs.',
                        'Architected Azure-based solutions with robust security, operational excellence and continuous performance tuning.',
                        'Owned software and data quality audits and led PI Planning for 500+ team members.'
                    ]
                },
                teradata: {
                    period: 'July 2016 – May 2018',
                    role: 'Delivery Manager – Analytical & Data Programs',
                    company: 'Teradata',
                    desc: [
                        'Led the major Analytical and Data Agile programme in Latin America with an $8M budget, using Teradata Vantage for big data analytics and data warehousing.',
                        'Managed, mentored and hired Data Services professionals: business modellers, ETL and BI consultants.',
                        'Oversaw batch data pipelines and scalable warehouse architectures for raw and unstructured data.',
                        'Established master data business rules and translated business scenarios into advanced analytics.'
                    ]
                },
                axcess: {
                    period: 'November 2011 – June 2016',
                    role: 'Technical Programme Manager',
                    company: 'Axcess Financial',
                    desc: [
                        'Directed distributed teams across Peru, the USA and the UK building backend systems, databases and SOA architectures.',
                        'Led DevOps pipelines and centralised IT operations with a monthly and quarterly delivery cadence.',
                        'Delivered a new Underwriting module and launched the Choice Loan product across 26 U.S. states.',
                        'Integrated ACH and accounting modules into the I2 Connection system.'
                    ]
                },
                avantec: {
                    period: 'April 2010 – November 2011',
                    role: 'Technical Lead & Integration Developer',
                    company: 'Avantec Soluciones Informáticas',
                    desc: [
                        'Designed enterprise integration and SOA projects for a major telecommunications provider.',
                        'Architected automated service provisioning systems connecting legacy AS/400 platforms with modern voice and data services.',
                        'Built performance optimisation tooling for process servers, resolving memory constraints.',
                        'Directed AS-IS / TO-BE business process modelling with IBM BPM and helped achieve CMMI Level 2.'
                    ]
                },
                epsgrau: {
                    period: 'February 2007 – April 2010',
                    role: 'System Analyst & Software Engineer',
                    company: 'EPS GRAU S.A.',
                    desc: [
                        'Defined core software and database architecture for new enterprise Java applications.',
                        'Led analysis, design and delivery of integrated commercial and payroll systems.',
                        'Managed technical requirements and schedules for critical operational data initiatives, including water meter device tracking.'
                    ]
                }
            },
            education: {
                eyebrow: 'Education',
                title: 'Foundations & continued learning',
                subtitle: 'Engineering fundamentals, business strategy and applied machine learning.',
                stanford: { institution: 'Stanford Continuing Studies', degree: 'Specialization Certificate, Machine Learning' },
                upm: { institution: 'Universidad Politécnica de Madrid', degree: 'Master of Business Administration' },
                unp: { institution: 'Universidad Nacional de Piura', degree: "Bachelor's Degree, Computer Engineering" }
            },
            certifications: {
                title: 'Certifications',
                line1: 'AWS Cloud Quest: Solutions Architect & Cloud Practitioner',
                line2: 'Oracle Certified Professional: Generative AI & Java EE 6 Programmer',
                line3: 'Microsoft Power BI Data Analyst & Azure Fundamentals',
                line4: 'SAFe Practice Consultant, Release Train Engineer, Product Manager/Owner Trainer & Advanced Scrum Master'
            },
            services: {
                eyebrow: 'Advisory',
                title: 'Advisory & hands-on support',
                subtitle: 'I help teams and leaders deliver predictably, organise their data and control cloud cost — without slowing delivery down.',
                delivery_title: 'Delivery Management',
                delivery_text: 'Diagnose flow, design the operating model and coach the people who run it.',
                delivery_points: [
                    'Flow audit and bottleneck analysis',
                    'Data-based forecasts and recovery plans',
                    'Coaching for delivery managers and teams'
                ],
                data_title: 'Data',
                data_text: 'From strategy to a dashboard that actually decides: metrics, quality and governance.',
                data_points: [
                    'Metric definitions and data contracts',
                    'Data architecture and governance',
                    'Executive dashboards and adoption'
                ],
                cloud_title: 'Cloud',
                cloud_text: 'Cost, architecture and cloud operations with a business case.',
                cloud_points: [
                    'Architecture and FinOps review',
                    'Tagging, budgets and guardrails',
                    'Unit economics and optimisation'
                ],
                cta_eyebrow: 'First conversation',
                cta_title: 'Shall we talk about your case?',
                cta_text: 'A 30-minute conversation to understand the context and see whether I can help.',
                book: 'Schedule a call',
                message: 'Send a message',
                note: "For now, sessions are booked by email — send a message and I'll propose times."
            },
            contact: {
                eyebrow: 'Contact',
                title: 'Ready to start a project?',
                subtitle: "Let's collaborate to drive your digital transformation — from data strategy to delivery.",
                email_label: 'Email Me',
                linkedin_label: 'Connect on',
                languages: 'Available in English and Spanish.'
            },
            form: {
                title: 'Send a message',
                name: 'Full Name',
                name_ph: 'Your Name',
                email: 'Email Address',
                email_ph: 'john@example.com',
                phone: 'Phone',
                phone_ph: '+1 234 567 890',
                message: 'Message',
                message_ph: 'Write your message here...',
                submit: 'Send Message',
                note: 'Sent securely through Google Forms.',
                success: 'Thank you! Your message has been sent successfully.',
                error: "We couldn't confirm the delivery. If you don't hear back, please email frank.rodriguez.lee@gmail.com."
            },
            footer: {
                tagline: 'Senior Delivery Manager & Technical Programme Manager',
                rights: 'All rights reserved.',
                back_to_top: 'Back to top'
            },
            links: { pdf: './Frank_Rodriguez_Resume_EN.pdf' }
        },

        es: {
            meta: {
                title: 'Frank Rodriguez Lee — Senior Delivery Manager | Portafolio',
                description: 'Frank Rodriguez Lee — Senior Delivery Manager y Technical Programme Manager. Dos décadas de experiencia en soluciones de datos y software a gran escala, y asesoría sobre delivery, datos y cloud.'
            },
            nav: {
                about: 'Sobre mí',
                experience: 'Trayectoria',
                education: 'Educación',
                services: 'Servicios',
                contact: 'Contacto',
                download: 'Descargar CV',
                menu: 'Abrir menú',
                close: 'Cerrar menú',
                lang_label: 'Idioma'
            },
            hero: {
                role: 'Senior Delivery Manager / Technical Programme Manager',
                name: 'Frank Rodriguez Lee',
                headline: 'Convirtiendo Datos y Tecnología en Activos Estratégicos de Negocio',
                description: 'Líder tecnológico orientado a resultados con dos décadas de experiencia diseñando, gestionando y manteniendo soluciones de datos y software a gran escala. Experto en conectar requerimientos de negocio con ejecución de ingeniería e implementar arquitecturas cloud robustas.',
                cta_primary: 'Ver Experiencia',
                cta_secondary: 'Contactar',
                scroll: 'Desliza',
                scroll_aria: 'Ir a los logros',
                alt: 'Retrato de Frank Rodriguez Lee'
            },
            a11y: {
                skip: 'Ir al contenido'
            },
            stats: {
                title: 'Hitos de carrera',
                years: 'Años liderando datos y tecnología',
                professionals: 'Profesionales de TI liderados en LATAM',
                budget: 'Mayor presupuesto de programa gestionado',
                states: 'Estados de EE. UU. alcanzados en un lanzamiento'
            },
            about: {
                eyebrow: 'Sobre mí',
                title: 'Liderazgo de entrega, con ingeniería detrás',
                subtitle: 'Dos décadas convirtiendo programas de datos complejos en entregas predecibles, en retail, utilities, finanzas, automoción y eCommerce.',
                p1: 'Soy un líder tecnológico y de datos orientado a resultados, con dos décadas de experiencia diseñando, gestionando y manteniendo soluciones de datos y software a gran escala. Mi trabajo vive en la intersección entre la estrategia de negocio y la ejecución de ingeniería: traduzco lo que el negocio necesita en arquitecturas, roadmaps y cadencias de entrega que resisten la presión.',
                p2: 'Me apasiona evaluar procesos, cuestionar sistemas legacy y establecer marcos de gestión del cambio que conviertan datos y tecnología en activos estratégicos. Eso implica aplicar design thinking, construir arquitecturas cloud robustas y acompañar a los equipos que las operan.',
                fact1: 'Conecta requerimientos de negocio con ejecución de ingeniería',
                fact2: 'Diseña plataformas de datos cloud en Azure y AWS',
                fact3: 'Lidera gestión del cambio, gobernanza y stewardship de datos',
                industries_label: 'Industrias',
                industries: 'Retail · Utilities · Finanzas · Automoción · eCommerce',
                strengths_title: 'En qué me enfoco',
                s1_title: 'Entrega a escala',
                s1_text: 'Coaching ágil, value stream mapping y PI Planning para portafolios de más de 150 personas.',
                s2_title: 'Plataformas de datos que perduran',
                s2_text: 'Frameworks ETL, data warehouses y pipelines gobernados, construidos para reutilizarse.',
                s3_title: 'Arquitectura cloud e integración',
                s3_text: 'Diseños en Azure y AWS que conectan SAP, MuleSoft y Salesforce en un todo coherente.',
                s4_title: 'Cambios que se sostienen',
                s4_text: 'Modelos operativos, stewardship y gobernanza que sobreviven al programa que los creó.',
                competencies_title: 'Competencias clave',
                c1: 'Metodologías Ágiles',
                c2: 'Análisis de Datos',
                c3: 'Design Thinking',
                c4: 'Arquitectura Cloud',
                c5: 'Liderazgo Transversal',
                c6: 'Gestión del Cambio',
                c7: 'Gestión de Programas y Entrega'
            },
            experience: {
                eyebrow: 'Trayectoria',
                title: 'Dos décadas de entrega',
                subtitle: 'De la ingeniería de software en Perú al liderazgo de programas de datos transfronterizos en Europa y las Américas.',
                current: 'Actualidad'
            },
            jobs: {
                ntt: {
                    period: 'Junio 2022 – Actualidad',
                    role: 'Senior Delivery Manager',
                    company: 'NTT DATA Europe & Latam',
                    desc: [
                        'Gestioné el descubrimiento, la entrega y el escalado de programas complejos de integración de datos (SAP / MuleSoft / Salesforce) en mercados de Norteamérica y Europa.',
                        'Lideré equipos multifuncionales de plataforma con más de 40 arquitectos, desarrolladores y analistas, mejorando el rendimiento de entrega en un 25% con prácticas ágiles.',
                        'Diseñé frameworks de infraestructura ETL con pipelines test-driven, mantenibles y reutilizables.',
                        'Establecí procesos de gestión del cambio para datos de entrada, stewardship, controles de acceso e implementación de sistemas.'
                    ]
                },
                telefonica: {
                    period: 'Mayo 2018 – Junio 2022',
                    role: 'Programme Manager / Solution Train Engineer',
                    company: 'Telefónica',
                    desc: [
                        'Lideré la entrega de soluciones y la transformación técnica de Canales Digitales en LATAM, gestionando hasta 150 profesionales de TI.',
                        'Definí el mapeo de flujo de valor de los canales digitales e integré tecnologías cloud para modernizar el almacenamiento de datos y las APIs de negocio.',
                        'Arquitecté soluciones en Azure con seguridad robusta, excelencia operativa y optimización continua del rendimiento.',
                        'Dirigí auditorías de calidad de software y datos y lideré el PI Planning de más de 500 personas.'
                    ]
                },
                teradata: {
                    period: 'Julio 2016 – Mayo 2018',
                    role: 'Delivery Manager – Programas Analíticos y de Datos',
                    company: 'Teradata',
                    desc: [
                        'Lideré el principal programa ágil de datos y analítica de Latinoamérica con un presupuesto de $8M, usando Teradata Vantage para big data y data warehousing.',
                        'Gestioné, mentoricé y contraté profesionales de Servicios de Datos: modeladores de negocio, consultores ETL y BI.',
                        'Supervisé pipelines de datos batch y arquitecturas de warehouse escalables para datos crudos y no estructurados.',
                        'Establecí reglas de negocio de datos maestros y traduje escenarios de negocio en capacidades analíticas avanzadas.'
                    ]
                },
                axcess: {
                    period: 'Noviembre 2011 – Junio 2016',
                    role: 'Technical Programme Manager',
                    company: 'Axcess Financial',
                    desc: [
                        'Dirigí equipos distribuidos en Perú, EE. UU. y Reino Unido para construir sistemas backend, bases de datos y arquitecturas SOA.',
                        'Lideré pipelines DevOps y centralicé las operaciones de TI con una cadencia de entrega mensual y trimestral.',
                        'Entregué un nuevo módulo de Underwriting y lancé el producto Choice Loan en 26 estados de EE. UU.',
                        'Integré módulos ACH y de contabilidad en el sistema I2 Connection.'
                    ]
                },
                avantec: {
                    period: 'Abril 2010 – Noviembre 2011',
                    role: 'Líder Técnico y Desarrollador de Integración',
                    company: 'Avantec Soluciones Informáticas',
                    desc: [
                        'Diseñé proyectos de integración empresarial y SOA para un gran operador de telecomunicaciones.',
                        'Arquitecté sistemas de aprovisionamiento automatizado de servicios, conectando plataformas legacy AS/400 con servicios modernos de voz y datos.',
                        'Construí herramientas de optimización de rendimiento para servidores de procesos, resolviendo restricciones de memoria.',
                        'Dirigí el modelado de procesos AS-IS / TO-BE con IBM BPM y contribuí a la certificación CMMI Nivel 2.'
                    ]
                },
                epsgrau: {
                    period: 'Febrero 2007 – Abril 2010',
                    role: 'Analista de Sistemas e Ingeniero de Software',
                    company: 'EPS GRAU S.A.',
                    desc: [
                        'Definí la arquitectura central de software y base de datos para nuevas aplicaciones empresariales en Java.',
                        'Lideré el análisis, diseño y entrega de sistemas integrados comerciales y de nómina.',
                        'Gestioné requerimientos técnicos y cronogramas de iniciativas críticas de datos operacionales, incluido el seguimiento de medidores de agua.'
                    ]
                }
            },
            education: {
                eyebrow: 'Educación',
                title: 'Bases y aprendizaje continuo',
                subtitle: 'Fundamentos de ingeniería, estrategia de negocio y machine learning aplicado.',
                stanford: { institution: 'Stanford Continuing Studies', degree: 'Certificado de Especialización, Machine Learning' },
                upm: { institution: 'Universidad Politécnica de Madrid', degree: 'Máster en Administración de Empresas (MBA)' },
                unp: { institution: 'Universidad Nacional de Piura', degree: 'Título Profesional, Ingeniería Informática' }
            },
            certifications: {
                title: 'Certificaciones',
                line1: 'AWS Cloud Quest: Solutions Architect y Cloud Practitioner',
                line2: 'Oracle Certified Professional: Generative AI y Java EE 6 Programmer',
                line3: 'Microsoft Power BI Data Analyst y Azure Fundamentals',
                line4: 'SAFe Practice Consultant, Release Train Engineer, Product Manager/Owner Trainer y Advanced Scrum Master'
            },
            services: {
                eyebrow: 'Asesoría',
                title: 'Asesoría y acompañamiento',
                subtitle: 'Ayudo a equipos y líderes a entregar con previsibilidad, ordenar sus datos y controlar el coste cloud sin frenar la entrega.',
                delivery_title: 'Delivery Management',
                delivery_text: 'Diagnostico el flujo, diseño el modelo operativo y acompaño a quienes lo ejecutan.',
                delivery_points: [
                    'Auditoría de flujo y cuellos de botella',
                    'Pronósticos con datos y planes de recuperación',
                    'Coaching para delivery managers y equipos'
                ],
                data_title: 'Datos',
                data_text: 'De la estrategia a un tablero que decide: métricas, calidad y gobierno.',
                data_points: [
                    'Definición de métricas y contratos de datos',
                    'Arquitectura y gobierno de datos',
                    'Tableros ejecutivos y adopción'
                ],
                cloud_title: 'Cloud',
                cloud_text: 'Coste, arquitectura y operación cloud con criterio de negocio.',
                cloud_points: [
                    'Revisión de arquitectura y FinOps',
                    'Etiquetado, presupuestos y guardrails',
                    'Unit economics y optimización'
                ],
                cta_eyebrow: 'Primera conversación',
                cta_title: '¿Hablamos de tu caso?',
                cta_text: 'Una conversación de 30 minutos para entender el contexto y ver si puedo ayudar.',
                book: 'Agendar una llamada',
                message: 'Escribir un mensaje',
                note: 'De momento, coordinamos la cita por email: escríbeme y te propongo horarios.'
            },
            contact: {
                eyebrow: 'Contacto',
                title: '¿Listo para comenzar un proyecto?',
                subtitle: 'Colaboremos para impulsar tu transformación digital: de la estrategia de datos a la entrega.',
                email_label: 'Envíame un correo',
                linkedin_label: 'Conecta en',
                languages: 'Disponible en inglés y español.'
            },
            form: {
                title: 'Enviar un mensaje',
                name: 'Nombre Completo',
                name_ph: 'Tu nombre',
                email: 'Correo Electrónico',
                email_ph: 'ejemplo@correo.com',
                phone: 'Teléfono',
                phone_ph: '+51 123 456 789',
                message: 'Mensaje',
                message_ph: 'Escribe tu consulta aquí...',
                submit: 'Enviar Mensaje',
                note: 'Enviado de forma segura mediante Google Forms.',
                success: '¡Gracias! Tu mensaje ha sido enviado correctamente.',
                error: 'No pudimos confirmar el envío. Si no recibes respuesta, escríbeme a frank.rodriguez.lee@gmail.com.'
            },
            footer: {
                tagline: 'Senior Delivery Manager y Technical Programme Manager',
                rights: 'Todos los derechos reservados.',
                back_to_top: 'Volver arriba'
            },
            links: { pdf: './Frank_Rodriguez_Resume_ES.pdf' }
        }
    };

    let currentLang = 'en';

    function getByPath(obj, path) {
        return path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj);
    }

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, (char) => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[char]));
    }

    function applyLanguage(lang) {
        const dict = translations[lang];
        if (!dict) return;
        currentLang = lang;
        html.lang = lang;

        document.title = dict.meta.title;
        const metaDescription = $('meta[name="description"]');
        if (metaDescription) metaDescription.setAttribute('content', dict.meta.description);

        $$('[data-i18n]').forEach((element) => {
            const value = getByPath(dict, element.dataset.i18n);
            if (typeof value === 'string') element.textContent = value;
        });

        $$('[data-i18n-list]').forEach((element) => {
            const value = getByPath(dict, element.dataset.i18nList);
            if (Array.isArray(value)) {
                element.innerHTML = value.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
            }
        });

        $$('[data-i18n-placeholder]').forEach((element) => {
            const value = getByPath(dict, element.dataset.i18nPlaceholder);
            if (typeof value === 'string') element.setAttribute('placeholder', value);
        });

        $$('[data-i18n-aria]').forEach((element) => {
            const value = getByPath(dict, element.dataset.i18nAria);
            if (typeof value === 'string') element.setAttribute('aria-label', value);
        });

        $$('[data-i18n-alt]').forEach((element) => {
            const value = getByPath(dict, element.dataset.i18nAlt);
            if (typeof value === 'string') element.setAttribute('alt', value);
        });

        $$('[data-pdf]').forEach((element) => {
            if (dict.links && dict.links.pdf) element.setAttribute('href', dict.links.pdf);
        });

        $$('[data-set-lang]').forEach((button) => {
            button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
        });

        const menuButton = document.getElementById('mobile-menu-btn');
        if (menuButton) {
            const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
            menuButton.setAttribute('aria-label', isOpen ? getByPath(dict, 'nav.close') : getByPath(dict, 'nav.menu'));
        }

        if (statusType) {
            setFormStatus(statusType, t(statusType === 'error' ? 'form.error' : 'form.success'));
        }

        try {
            localStorage.setItem('frl.lang', lang);
        } catch (error) {
            /* Storage can be unavailable (private mode); language still applies. */
        }
    }

    function initialLanguage() {
        try {
            const stored = localStorage.getItem('frl.lang');
            if (stored === 'en' || stored === 'es') return stored;
        } catch (error) {
            /* ignore */
        }
        const browserLang = (navigator.languages && navigator.languages[0]) || navigator.language || '';
        return browserLang.toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
    }

    function t(path) {
        const value = getByPath(translations[currentLang], path);
        return typeof value === 'string' ? value : '';
    }

    $$('[data-set-lang]').forEach((button) => {
        button.addEventListener('click', () => applyLanguage(button.dataset.setLang));
    });

    /* ----------------------------------------------------------------------
       2. Navigation, scroll progress and section spy
       ---------------------------------------------------------------------- */
    const nav = $('#site-nav');
    const progressBar = $('#progress-bar');
    const toTop = $('#to-top');
    const timeline = $('#timeline');
    const timelineProgress = $('#timeline-progress');
    const contactSection = $('#contact');

    const sectionIds = ['about', 'experience', 'education', 'servicios', 'contact'];
    const navLinks = $$('.nav-links a[data-nav]');
    const spySections = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    function setActiveSection(id) {
        navLinks.forEach((link) => {
            const active = link.dataset.nav === id;
            link.classList.toggle('is-active', active);
            if (active) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    if ('IntersectionObserver' in window && spySections.length) {
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActiveSection(entry.target.id);
            });
        }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

        spySections.forEach((section) => spy.observe(section));
    }

    function updateTimeline() {
        if (!timeline || !timelineProgress) return;
        const rect = timeline.getBoundingClientRect();
        const travelled = window.innerHeight * 0.55 - rect.top;
        const ratio = rect.height > 0 ? travelled / rect.height : 0;
        const clamped = Math.max(0, Math.min(1, ratio));
        timelineProgress.style.transform = `scaleY(${clamped.toFixed(4)})`;
    }

    let scrollQueued = false;

    function onScroll() {
        const y = window.scrollY || window.pageYOffset;
        const max = document.documentElement.scrollHeight - window.innerHeight;

        if (nav) nav.classList.toggle('is-stuck', y > 16);
        if (progressBar) progressBar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;

        // The floating button sits over the bottom-right corner, where the
        // contact form lives on small screens. Hide it as soon as the contact
        // section is in view so it can never steal a click from the form.
        const contactInView = contactSection
            ? contactSection.getBoundingClientRect().top < window.innerHeight - 24
            : false;
        const showTop = y > 640 && !contactInView;
        if (toTop) {
            toTop.classList.toggle('is-visible', showTop);
            toTop.tabIndex = showTop ? 0 : -1;
            toTop.setAttribute('aria-hidden', String(!showTop));
        }

        updateTimeline();
        checkCounters();
    }

    function requestScrollUpdate() {
        if (scrollQueued) return;
        scrollQueued = true;
        window.requestAnimationFrame(() => {
            scrollQueued = false;
            onScroll();
        });
    }

    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', requestScrollUpdate);

    if (toTop) {
        toTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        });
    }

    /* ----------------------------------------------------------------------
       3. Mobile menu
       ---------------------------------------------------------------------- */
    const burger = $('#mobile-menu-btn');
    const mobileMenu = $('#mobile-menu');

    function setMenu(open) {
        if (!burger || !mobileMenu) return;
        mobileMenu.classList.toggle('is-open', open);
        burger.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', String(open));
        burger.setAttribute('aria-label', open ? t('nav.close') : t('nav.menu'));
        document.body.classList.toggle('menu-open', open);
    }

    if (burger && mobileMenu) {
        burger.addEventListener('click', () => {
            setMenu(!mobileMenu.classList.contains('is-open'));
        });

        $$('#mobile-menu a').forEach((link) => {
            link.addEventListener('click', () => setMenu(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') setMenu(false);
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) setMenu(false);
        });
    }

    /* ----------------------------------------------------------------------
       4. Reveal on scroll + counters
       ---------------------------------------------------------------------- */
    const revealElements = $$('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

        revealElements.forEach((element) => revealObserver.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add('is-visible'));
    }

    function animateCounter(element) {
        const target = Number(element.dataset.countTo || 0);
        const prefix = element.dataset.prefix || '';
        const suffix = element.dataset.suffix || '';

        if (reduceMotion) {
            element.textContent = `${prefix}${target}${suffix}`;
            return;
        }

        const duration = 1500;
        const start = performance.now();

        function frame(now) {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            element.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
            if (progress < 1) window.requestAnimationFrame(frame);
        }

        window.requestAnimationFrame(frame);
    }

    const counters = $$('[data-count-to]');
    const pendingCounters = new Set(counters);

    if (counters.length) {
        // Start from zero so the fallback values in the HTML never flash before
        // the counter is triggered by scrolling.
        if (!reduceMotion) {
            counters.forEach((counter) => {
                const prefix = counter.dataset.prefix || '';
                const suffix = counter.dataset.suffix || '';
                counter.textContent = `${prefix}0${suffix}`;
            });
        }

        checkCounters();
    }

    // Scroll-based instead of an IntersectionObserver: jumping straight to an
    // anchor (or deep-linking) must still settle the numbers instead of
    // leaving zeros on screen.
    function checkCounters() {
        if (!pendingCounters.size) return;

        const triggerLine = window.innerHeight * 0.9;
        pendingCounters.forEach((counter) => {
            if (counter.getBoundingClientRect().top >= triggerLine) return;
            pendingCounters.delete(counter);
            animateCounter(counter);
        });
    }

    /* ----------------------------------------------------------------------
       5. 3D tilt, magnetic buttons, hero spotlight
       ---------------------------------------------------------------------- */
    function initTilt() {
        if (reduceMotion || !canHover) return;

        $$('[data-tilt]').forEach((element) => {
            const strength = Number(element.dataset.tilt) || 6;
            let frame = null;

            function onMove(event) {
                const rect = element.getBoundingClientRect();
                const px = (event.clientX - rect.left) / rect.width;
                const py = (event.clientY - rect.top) / rect.height;
                const rotateX = (0.5 - py) * strength * 2;
                const rotateY = (px - 0.5) * strength * 2;

                if (frame) return;
                frame = window.requestAnimationFrame(() => {
                    frame = null;
                    element.style.setProperty('--rx', `${rotateX.toFixed(2)}deg`);
                    element.style.setProperty('--ry', `${rotateY.toFixed(2)}deg`);
                    element.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
                    element.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
                });
                element.classList.add('is-tilting');
            }

            function reset() {
                element.classList.remove('is-tilting');
                element.style.setProperty('--rx', '0deg');
                element.style.setProperty('--ry', '0deg');
            }

            element.addEventListener('pointermove', onMove);
            element.addEventListener('pointerleave', reset);
            element.addEventListener('pointercancel', reset);
        });
    }

    function initMagnetic() {
        if (reduceMotion || !canHover) return;

        $$('[data-magnetic]').forEach((element) => {
            element.addEventListener('pointermove', (event) => {
                const rect = element.getBoundingClientRect();
                const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
                const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
                element.style.setProperty('--mx', `${x.toFixed(1)}px`);
                element.style.setProperty('--my', `${y.toFixed(1)}px`);
            });

            element.addEventListener('pointerleave', () => {
                element.style.setProperty('--mx', '0px');
                element.style.setProperty('--my', '0px');
            });
        });
    }

    function initHeroSpotlight() {
        const hero = $('#top');
        const spotlight = $('#hero-spotlight');
        if (!hero || !spotlight) return;

        hero.addEventListener('pointermove', (event) => {
            const rect = hero.getBoundingClientRect();
            spotlight.style.setProperty('--sx', `${(event.clientX - rect.left).toFixed(0)}px`);
            spotlight.style.setProperty('--sy', `${(event.clientY - rect.top).toFixed(0)}px`);
        });
    }

    /* ----------------------------------------------------------------------
       6. Marquee duplication (seamless loop)
       ---------------------------------------------------------------------- */
    function initMarquee() {
        const track = $('[data-marquee]');
        if (!track) return;
        const list = track.querySelector('.chips');
        if (!list) return;

        const clone = list.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
    }

    /* ----------------------------------------------------------------------
       7. Contact form (Google Forms + hidden iframe)
       ---------------------------------------------------------------------- */
    const form = $('#contactForm');
    const hiddenIframe = $('#hidden_iframe');
    const submitButton = $('#form-submit');
    const formStatus = $('#form-status');
    const formStatusText = $('#form-status-text');
    let submitting = false;
    let statusType = null;
    let safetyTimer = null;

    function setFormLoading(loading) {
        if (!submitButton) return;
        submitButton.classList.toggle('is-loading', loading);
        if (loading) {
            submitButton.setAttribute('aria-busy', 'true');
        } else {
            submitButton.removeAttribute('aria-busy');
        }
    }

    function setFormStatus(type, message, reveal = false) {
        if (!formStatus || !formStatusText) return;
        statusType = type;
        formStatus.hidden = false;
        formStatus.classList.toggle('is-error', type === 'error');
        const icon = formStatus.querySelector('use');
        if (icon) icon.setAttribute('href', type === 'error' ? '#i-close' : '#i-check');
        formStatusText.textContent = message;

        if (reveal) {
            formStatus.scrollIntoView({
                block: 'center',
                inline: 'nearest',
                behavior: reduceMotion ? 'auto' : 'smooth'
            });
        }
    }

    function clearFormStatus() {
        if (!formStatus) return;
        statusType = null;
        formStatus.hidden = true;
        formStatus.classList.remove('is-error');
    }

    if (form) {
        form.addEventListener('submit', (event) => {
            if (submitting) {
                event.preventDefault();
                return;
            }

            clearFormStatus();
            submitting = true;
            setFormLoading(true);

            window.clearTimeout(safetyTimer);
            safetyTimer = window.setTimeout(() => {
                if (!submitting) return;
                submitting = false;
                setFormLoading(false);
                setFormStatus('error', t('form.error'), true);
            }, 20000);
        });

        form.addEventListener('input', () => {
            if (statusType) clearFormStatus();
        });
    }

    if (hiddenIframe) {
        hiddenIframe.addEventListener('load', () => {
            if (!submitting) return;
            submitting = false;
            window.clearTimeout(safetyTimer);
            setFormLoading(false);
            if (form) form.reset();
            setFormStatus('success', t('form.success'), true);
        });
    }

    /* ----------------------------------------------------------------------
       8. Advisory CTA (Calendly when configured, contact form otherwise)
       ---------------------------------------------------------------------- */
    const calendlyTrigger = $('[data-calendly]');
    let calendlyWidget = null;

    function loadCalendlyWidget() {
        if (window.Calendly) return Promise.resolve(window.Calendly);
        if (calendlyWidget) return calendlyWidget;

        // The popup stylesheet is best effort: the widget still works without it.
        const stylesheet = document.createElement('link');
        stylesheet.rel = 'stylesheet';
        stylesheet.href = 'https://assets.calendly.com/assets/external/widget.css';
        document.head.appendChild(stylesheet);

        calendlyWidget = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://assets.calendly.com/assets/external/widget.js';
            script.async = true;
            script.onload = () => resolve(window.Calendly);
            script.onerror = () => reject(new Error('Calendly widget failed to load'));
            document.head.appendChild(script);
        });

        return calendlyWidget;
    }

    function openCalendly(url) {
        loadCalendlyWidget()
            .then((widget) => {
                if (widget && typeof widget.initPopupWidget === 'function') {
                    widget.initPopupWidget({ url });
                } else {
                    // The anchor already had preventDefault(); a same-tab
                    // navigation is the reliable fallback when the widget is
                    // missing or blocked by an extension.
                    window.location.assign(url);
                }
            })
            .catch(() => window.location.assign(url));
    }

    function initAdvisory() {
        if (!calendlyTrigger) return;

        const config = window.FRL_CONFIG || {};
        const url = typeof config.calendlyUrl === 'string' ? config.calendlyUrl.trim() : '';
        const note = $('#calendly-note');

        // No Calendly yet: prefill the contact form and let the anchor scroll there.
        if (!url) {
            calendlyTrigger.setAttribute('href', '#contact');
            calendlyTrigger.removeAttribute('target');
            calendlyTrigger.removeAttribute('rel');
            if (note) note.hidden = false;

            calendlyTrigger.addEventListener('click', (event) => {
                // Opening the contact section in a new tab should not mutate this one.
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

                const textarea = $('#mensaje');
                if (textarea && !textarea.value.trim()) {
                    const prefill = (config.bookingPrefill || {})[currentLang] || '';
                    textarea.value = prefill;
                    textarea.dispatchEvent(new Event('input', { bubbles: true }));
                }

                window.setTimeout(() => {
                    const name = $('#nombre');
                    if (name) name.focus({ preventScroll: true });
                }, reduceMotion ? 60 : 650);
            });
            return;
        }

        calendlyTrigger.setAttribute('href', url);
        calendlyTrigger.setAttribute('target', '_blank');
        calendlyTrigger.setAttribute('rel', 'noopener');
        if (note) note.hidden = true;

        calendlyTrigger.addEventListener('click', (event) => {
            // Keep the native behaviour for "open in new tab" intents.
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            openCalendly(url);
        });
    }

    /* ----------------------------------------------------------------------
       9. Footer year
       ---------------------------------------------------------------------- */
    const year = $('#year');
    if (year) year.textContent = new Date().getFullYear();

    /* ----------------------------------------------------------------------
       10. Boot
       ---------------------------------------------------------------------- */
    initMarquee();
    applyLanguage(initialLanguage());
    initTilt();
    initMagnetic();
    initHeroSpotlight();
    initAdvisory();
    requestScrollUpdate();
})();
