// Set dynamic year
document.getElementById('year').textContent = new Date().getFullYear();

// Source of Truth
const translations = {
    es: {
        nav: {
            brand: "Frank Rodriguez Lee",
            about: "Sobre mí",
            experience: "Trayectoria",
            education: "Educación",
            contact: "Contacto",
            btn_download: "Descargar CV"
        },
        hero: {
            name: "Frank Rodriguez Lee",
            role: "Senior Delivery Manager / Technical Programme Manager",
            headline: "Convirtiendo Datos y Tecnología en Activos Estratégicos de Negocio",
            description: "Líder tecnológico orientado a resultados con dos décadas de experiencia diseñando, gestionando y manteniendo soluciones de datos y software a gran escala en múltiples industrias (Retail, Utilities, Finanzas, Automotriz y eCommerce). Experto en conectar requerimientos de negocio con ejecución de ingeniería e implementar arquitecturas cloud robustas.",
            cta_primary: "Ver Experiencia",
            cta_secondary: "Contactar"
        },
        jobs: {
            ntt: {
                period: "Junio 2022 – Actualidad",
                role: "Senior Delivery Manager",
                company: "NTT DATA Europe & Latam",
                desc: "• Gestioné programas complejos de integración de datos (SAP/MuleSoft/Salesforce) en mercados de Norteamérica y Europa.\n• Lideré equipos multifuncionales de plataforma (40+ miembros), mejorando el rendimiento de entrega en un 25%.\n• Diseñé frameworks de infraestructura ETL asegurando pipelines mantenibles y reutilizables.\n• Facilité procesos de gestión del cambio para gobernanza de datos e implementación de sistemas."
            },
            telefonica: {
                period: "Mayo 2018 – Junio 2022",
                role: "Programme Manager / Solution Train Engineer",
                company: "Telefónica",
                desc: "• Lideré la entrega de soluciones y transformación técnica para Canales Digitales en LATAM, gestionando hasta 150 profesionales de TI.\n• Definí el mapeo de flujo de valor integrando tecnologías cloud para modernización de datos.\n• Arquitecté soluciones cloud (Azure) con seguridad robusta y optimización de rendimiento.\n• Lideré el proceso de PI Planning para 500+ miembros, auditando calidad de software y datos."
            },
            teradata: {
                period: "Julio 2016 – Mayo 2018",
                role: "Delivery Manager – Programas Analíticos y de Datos",
                company: "Teradata",
                desc: "• Lideré el principal Programa Ágil de Datos y Analítica en Latinoamérica ($8M de presupuesto).\n• Gestioné profesionales de Servicios de Datos (Modeladores de Negocio, Consultores ETL/BI).\n• Supervisé la implementación de pipelines de datos para ingesta y arquitecturas de warehouse.\n• Impulsé procesos de optimización de datos y reglas de negocio de datos maestros."
            },
            axcess: {
                period: "Noviembre 2011 – Junio 2016",
                role: "Technical Programme Manager",
                company: "Axcess Financial",
                desc: "• Dirigí equipos multifuncionales (Perú, EE.UU., RU) para construir sistemas backend, bases de datos y arquitecturas SOA.\n• Lideré la implementación de pipelines DevOps y operaciones de TI centralizadas.\n• Entregué el nuevo Módulo de Underwriting y lancé Choice Loan en 26 estados de EE.UU.\n• Integré módulos ACH y Contabilidad en el Sistema I2 Connection."
            },
            avantec: {
                period: "Abril 2010 – Noviembre 2011",
                role: "Líder Técnico y Desarrollador de Integración",
                company: "Avantec Soluciones Informáticas",
                desc: "• Diseñé proyectos de integración empresarial y SOA, estableciendo flujos de trabajo de datos fundamentales.\n• Arquitecté sistemas de aprovisionamiento automatizado de servicios integrando plataformas legacy AS/400.\n• Implementé herramientas de optimización de rendimiento para servidores de procesos.\n• Dirigí modelado de procesos de negocio AS-IS/TO-BE usando suites IBM BPM."
            },
            epsgrau: {
                period: "Febrero 2007 – Abril 2010",
                role: "Analista de Sistemas e Ingeniero de Software",
                company: "EPS GRAU S.A.",
                desc: "• Definí la arquitectura de software y base de datos para aplicaciones empresariales (Java).\n• Lideré el análisis, diseño y desarrollo de sistemas comerciales y de nómina integrados.\n• Gestioné requerimientos técnicos para iniciativas críticas de datos operacionales."
            }
        },
        education: {
            title: "Educación",
            stanford: { institution: "Stanford Continuing Studies", degree: "Certificado de Especialización, Machine Learning" },
            upm: { institution: "Universidad Politécnica de Madrid", degree: "Máster en Administración de Empresas (MBA)" },
            unp: { institution: "Universidad Nacional de Piura", degree: "Título Profesional, Ingeniería Informática" }
        },
        certifications: {
            title: "Certificaciones",
            line1: "AWS Cloud Quest: Solutions Architect, Cloud Practitioner",
            line2: "Oracle Certified Professional Generative AI, Java EE 6 Programmer",
            line3: "Microsoft Power BI Data Analyst, Azure Fundamentals",
            line4: "SAFe Practice Consultant, Release Train Engineer, Product Manager/Owner Trainer, Advanced Scrum Master"
        },
        footer: {
            rights: "Todos los derechos reservados."
        },
        links: {
            pdf: "./Frank_Rodriguez_Resume_ES.pdf"
        },
        contact: {
            headline: "¿Listo para comenzar un proyecto?",
            subheadline: "Colaboremos para impulsar tu transformación digital.",
            email_label: "Envíame un correo",
            linkedin_label: "Conecta en"
        },
        form: {
            name: "Nombre Completo",
            name_ph: "Tu nombre",
            email: "Correo Electrónico",
            email_ph: "ejemplo@correo.com",
            phone: "Teléfono",
            phone_ph: "+51 123 456 789",
            message: "Mensaje",
            message_ph: "Escribe tu consulta aquí...",
            submit: "Enviar Mensaje"
        }
    },
    en: {
        nav: {
            brand: "Frank Rodriguez Lee",
            about: "About",
            experience: "Career",
            education: "Education",
            contact: "Contact",
            btn_download: "Download Resume"
        },
        hero: {
            name: "Frank Rodriguez Lee",
            role: "Senior Delivery Manager / Technical Programme Manager",
            headline: "Turning Data & Technology into Strategic Business Assets",
            description: "Results-driven technology and data leader with two decades of experience designing, managing, and maintaining large-scale data and software solutions across Retail, Utilities, Finance, Automotive and eCommerce. Expert in bridging business requirements with engineering execution and implementing robust cloud-based architectures.",
            cta_primary: "View Experience",
            cta_secondary: "Get in Touch"
        },
        jobs: {
            ntt: {
                period: "June 2022 – Present",
                role: "Senior Delivery Manager",
                company: "NTT DATA Europe & Latam",
                desc: "• Managed complex data integration programs (SAP/MuleSoft/Salesforce) across North American and European markets.\n• Led cross-functional platform teams (40+ members), improving delivery performance by 25%.\n• Designed ETL infrastructure frameworks ensuring test-driven, maintainable pipelines.\n• Facilitated change management processes for data governance and system implementations."
            },
            telefonica: {
                period: "May 2018 – June 2022",
                role: "Programme Manager / Solution Train Engineer",
                company: "Telefónica",
                desc: "• Led solution delivery and technical transformation for Digital Channels across LATAM, managing up to 150 IT professionals.\n• Defined value stream mapping integrating cloud computing technologies for data modernization.\n• Architected cloud-based solutions (Azure) with robust security and performance tuning.\n• Led PI Planning process for 500+ team members, auditing software and data quality."
            },
            teradata: {
                period: "July 2016 – May 2018",
                role: "Delivery Manager – Analytical & Data Programs",
                company: "Teradata",
                desc: "• Led the major Analytical and Data Agile Program in Latin America ($8M budget).\n• Managed Data Services professionals (Business Modelers, ETL/BI Consultants).\n• Oversaw data pipeline implementation for batch data ingestion and warehouse architectures.\n• Drove data optimization and master data business rules across the organization."
            },
            axcess: {
                period: "November 2011 – June 2016",
                role: "Technical Programme Manager",
                company: "Axcess Financial",
                desc: "• Directed cross-functional teams across Peru, USA, UK to build backend systems, databases, and SOA architectures.\n• Led DevOps pipeline implementation and centralized IT operations.\n• Delivered new Underwriting Module and launched Choice Loan Product across 26 U.S. states.\n• Integrated ACH and Accounting modules into the I2 Connection System."
            },
            avantec: {
                period: "April 2010 – November 2011",
                role: "Technical Lead & Integration Developer",
                company: "Avantec Soluciones Informáticas",
                desc: "• Designed and built enterprise integration and SOA projects, establishing foundational data workflows.\n• Architected automated service provisioning systems integrating legacy AS/400 platforms.\n• Implemented performance optimization tools for process servers.\n• Directed AS-IS/TO-BE business process modeling using IBM BPM suites."
            },
            epsgrau: {
                period: "February 2007 – April 2010",
                role: "System Analyst & Software Engineer",
                company: "EPS GRAU S.A.",
                desc: "• Defined core software and database architecture for enterprise applications (Java).\n• Led analysis, design, and development of integrated commercial and payroll systems.\n• Managed technical requirements for critical data initiatives including water meter device tracking."
            }
        },
        education: {
            title: "Education",
            stanford: { institution: "Stanford Continuing Studies", degree: "Specialization Certificate, Machine Learning" },
            upm: { institution: "Universidad Politécnica de Madrid", degree: "Master of Business Administration" },
            unp: { institution: "Universidad Nacional de Piura", degree: "Bachelor's Degree, Computer Engineering" }
        },
        certifications: {
            title: "Certifications",
            line1: "AWS Cloud Quest: Solutions Architect, Cloud Practitioner",
            line2: "Oracle Certified Professional Generative AI, Java EE 6 Programmer",
            line3: "Microsoft Power BI Data Analyst, Azure Fundamentals",
            line4: "SAFe Practice Consultant, Release Train Engineer, Product Manager/Owner Trainer, Advanced Scrum Master"
        },
        footer: {
            rights: "All rights reserved."
        },
        links: {
            pdf: "./Frank_Rodriguez_Resume_EN.pdf"
        },
        contact: {
            headline: "Ready to start a project?",
            subheadline: "Let's collaborate to drive your digital transformation.",
            email_label: "Email Me",
            linkedin_label: "Connect on"
        },
        form: {
            name: "Full Name",
            name_ph: "Your Name",
            email: "Email Address",
            email_ph: "john@example.com",
            phone: "Phone",
            phone_ph: "+1 234 567 890",
            message: "Message",
            message_ph: "Write your message here...",
            submit: "Send Message"
        }
    }
};

// State
let currentLang = 'en'; // default

// Elements
const langSwitchBtn = document.getElementById('lang-switch');
const langSwitchBtnMobile = document.getElementById('lang-switch-mobile');
const langText = document.getElementById('lang-text');
const btnDownload = document.getElementById('btn-download');
const btnDownloadMobile = document.getElementById('btn-download-mobile');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

// Functions
function updateLanguage(lang) {
    currentLang = lang;
    const data = translations[lang];

    // Update Text Elements
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const keys = key.split('.');
        let value = data;
        keys.forEach(k => {
            value = value[k];
        });
        if (value) element.textContent = value;
    });

    // Update Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const keys = key.split('.');
        let value = data;
        keys.forEach(k => {
            value = value[k];
        });
        if (value) element.placeholder = value;
    });

    // Update PDF Links
    const pdfLink = data.links.pdf;
    if (btnDownload) btnDownload.href = pdfLink;
    if (btnDownloadMobile) btnDownloadMobile.href = pdfLink;

    // Update Toggle Button Text
    if (langText) langText.textContent = lang === 'es' ? 'EN' : 'ES';
}

function toggleLanguage() {
    const newLang = currentLang === 'es' ? 'en' : 'es';
    updateLanguage(newLang);
}

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Language Switch Events
langSwitchBtn.addEventListener('click', toggleLanguage);
langSwitchBtnMobile.addEventListener('click', toggleLanguage);

// Close mobile menu on link click
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Initialize (default to English)
updateLanguage('en');

// Contact Form Handlers
let enviado = false;
const hiddenIframe = document.getElementById('hidden_iframe');

function confirmarEnvio() {
    enviado = true;
    // Attach onload listener AFTER form submission so the initial page-load
    // event of the iframe is ignored and only the Google Forms response triggers it.
    hiddenIframe.onload = respuestaCargada;
}

function respuestaCargada() {
    if (enviado) {
        const lang = currentLang;
        const msg = lang === 'es' ? "¡Gracias! Tu mensaje ha sido enviado correctamente." : "Thank you! Your message has been sent successfully.";
        alert(msg);
        document.getElementById("contactForm").reset();
        enviado = false;
        // Remove listener so subsequent page navigations don't re-trigger
        hiddenIframe.onload = null;
    }
}
