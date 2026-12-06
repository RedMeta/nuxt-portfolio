<script setup lang="ts">
import importedCvUrl from '~/assets/Alfred_Sinameta_CV_2026.pdf?url'

const cvUrl = importedCvUrl.replace(/\?t=\d+$/, '')

useSeoMeta({
  title: 'Alfred Sinameta — Full Stack Developer',
  description: 'Sviluppatore full stack a Ceccano, Italia. Creo applicazioni web e API, dal frontend all’infrastruttura.'
})

const experience = [
  {
    period: '2023 — 2025',
    company: 'Integrapp Srl',
    role: 'Full Stack Developer',
    details: [
      'Sviluppo e manutenzione di applicazioni web enterprise con Next.js e Vue.js.',
      'Implementazione di funzionalità frontend e backend con JavaScript e TypeScript.',
      'Integrazione di API e gestione dei dati applicativi in team.'
    ],
    stack: 'Next.js · Vue.js · JavaScript · TypeScript'
  },
  {
    period: '2022 — 2023',
    company: 'OndaTeta Srl',
    role: 'Backend Developer',
    details: [
      'Sviluppo backend con Node.js e TypeScript e manutenzione di API REST.',
      'Testing automatizzato con Jest e collaborazione all’analisi di nuove funzionalità.'
    ],
    stack: 'Node.js · TypeScript · REST API · Jest'
  }
]

const skillGroups = [
  {
    number: '01',
    name: 'Frontend',
    description: 'Interfacce accessibili, curate e veloci.',
    skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'HTML5', 'CSS3']
  },
  {
    number: '02',
    name: 'Backend',
    description: 'Servizi affidabili e API ben strutturate.',
    skills: ['Node.js', 'Express.js', 'API REST', 'SQL']
  },
  {
    number: '03',
    name: 'Dati',
    description: 'Modellazione e gestione dei dati applicativi.',
    skills: ['PostgreSQL', 'MySQL', 'MariaDB', 'SQLite', 'MongoDB', 'Supabase']
  },
  {
    number: '04',
    name: 'Infrastruttura',
    description: 'Dallo sviluppo al deploy, con solide basi Linux.',
    skills: ['Docker', 'Linux', 'Git', 'Nginx', 'AWS', 'Azure']
  }
]
</script>

<template>
  <div id="top" class="portfolio">
    <header class="site-header">
      <a class="brand" href="#top" aria-label="Alfred Sinameta, inizio pagina">
        <span class="brand-mark">AS</span>
        <span class="brand-copy">
          <strong>ALFRED SINAMETA</strong>
          <small>FULL STACK DEVELOPER</small>
        </span>
      </a>

      <nav class="main-nav" aria-label="Navigazione principale">
        <a href="#percorso">Percorso</a>
        <a href="#stack">Competenze</a>
        <a href="#contatti">Contatti</a>
      </nav>

      <a class="header-link" :href="cvUrl" target="_blank" rel="noreferrer">
        Apri il CV <span aria-hidden="true">↗</span>
      </a>
    </header>

    <main>
      <section class="hero section-wrap" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow"><span class="availability-dot" /> CECCANO, ITALIA <span class="eyebrow-divider">/</span> FULL STACK DEVELOPER</p>
          <h1 id="hero-title">Dal primo<br><span class="accent-text">pixel</span> al<br class="mobile-break"> deploy<span class="accent-text">.</span></h1>
          <p class="hero-description">
            Sviluppo applicazioni web e API, seguendo ogni passaggio:
            dall’interfaccia all’infrastruttura.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="#percorso">Scopri il mio percorso <span aria-hidden="true">↓</span></a>
            <a class="text-link" href="mailto:alfredsinameta00@gmail.com">Parliamone <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div class="hero-visual" role="img" aria-label="Schema del mio flusso di lavoro: interfaccia, API, dati e deploy">
          <div class="visual-orbit orbit-one" />
          <div class="visual-orbit orbit-two" />
          <div class="visual-caption"><span>WORKFLOW / 001</span><span>END TO END</span></div>
          <div class="flow-card">
            <div class="flow-heading"><span>UN PRODOTTO, OGNI LIVELLO</span><span class="flow-live"><i /> ONLINE</span></div>
            <div class="flow-step">
              <span class="flow-number">01</span>
              <div><small>FRONTEND</small><strong>L’esperienza</strong></div>
              <span class="flow-stack">Next.js · Vue.js</span>
            </div>
            <div class="flow-connector"><span /></div>
            <div class="flow-step">
              <span class="flow-number">02</span>
              <div><small>BACKEND</small><strong>La logica</strong></div>
              <span class="flow-stack">Node.js · API</span>
            </div>
            <div class="flow-connector"><span /></div>
            <div class="flow-step">
              <span class="flow-number">03</span>
              <div><small>INFRASTRUTTURA</small><strong>La consegna</strong></div>
              <span class="flow-stack">Docker · Linux</span>
            </div>
            <div class="flow-footer"><span>DAL CODICE ALLA PRODUZIONE</span><span>●</span></div>
          </div>
          <span class="visual-index">A / 01</span>
        </div>
      </section>

      <section class="intro-strip" aria-label="Profilo">
        <div class="strip-inner">
          <p><span class="strip-label">FOCUS</span> Web app <b>·</b> API <b>·</b> Infrastruttura</p>
          <p><span class="strip-label">FORMAZIONE</span> 42 Roma Luiss <b>·</b> 2020 — 2023</p>
          <p><span class="strip-label">LINGUE</span> Italiano <b>·</b> Inglese B1</p>
        </div>
      </section>

      <section id="percorso" class="section-wrap experience-section">
        <div class="section-heading">
          <div>
            <p class="section-kicker"><span>01</span> / ESPERIENZA</p>
            <h2>Imparare.<br><em>Costruire. Iterare.</em></h2>
          </div>
          <p class="section-summary">Esperienza in team di sviluppo, tra prodotti enterprise, servizi backend e funzionalità pensate per le persone che li usano.</p>
        </div>

        <div class="timeline">
          <article v-for="(job, index) in experience" :key="job.company" class="experience-card">
            <div class="timeline-marker"><span>0{{ index + 1 }}</span></div>
            <div class="job-period">{{ job.period }}</div>
            <div class="job-content">
              <div class="job-title-row">
                <div>
                  <h3>{{ job.company }}</h3>
                  <p class="job-role">{{ job.role }}</p>
                </div>
                <span class="job-arrow" aria-hidden="true">↗</span>
              </div>
              <ul>
                <li v-for="detail in job.details" :key="detail">{{ detail }}</li>
              </ul>
              <p class="job-stack">{{ job.stack }}</p>
            </div>
          </article>
        </div>
      </section>

      <section id="stack" class="stack-section">
        <div class="section-wrap">
          <div class="section-heading stack-heading">
            <div>
              <p class="section-kicker"><span>02</span> / TOOLKIT</p>
              <h2>Gli strumenti<br><em>del mestiere.</em></h2>
            </div>
            <p class="section-summary">La tecnologia giusta per risolvere il problema, con attenzione a tutto il sistema e non solo a un singolo layer.</p>
          </div>

          <div class="skills-grid">
            <article v-for="group in skillGroups" :key="group.number" class="skill-card">
              <div class="skill-card-top"><span>{{ group.number }}</span><span aria-hidden="true">✳</span></div>
              <h3>{{ group.name }}</h3>
              <p>{{ group.description }}</p>
              <ul class="skill-list">
                <li v-for="skill in group.skills" :key="skill">{{ skill }}</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section class="section-wrap education-section">
        <div class="section-heading education-heading">
          <div>
            <p class="section-kicker"><span>03</span> / FORMAZIONE</p>
            <h2>Fondamenta<br><em>solide.</em></h2>
          </div>
        </div>
        <div class="education-grid">
          <article class="education-card education-primary">
            <span class="education-period">2020 — 2023</span>
            <h3>42 Roma Luiss</h3>
            <p>Software Engineering e sviluppo Full Stack. Programmazione C/C++, algoritmi, networking, sistemi Unix/Linux e sviluppo web.</p>
            <span class="education-mark">42</span>
          </article>
          <article class="education-card">
            <span class="education-period">2014 — 2019</span>
            <h3>I.T.I.S. Don G. Morosini</h3>
            <p>Diploma di Perito tecnico elettronico ed elettrotecnico.</p>
          </article>
          <article class="education-card education-notes">
            <span class="education-period">ALTRE NOTE</span>
            <h3>Curioso per natura.</h3>
            <p>ECDL Full Standard <span>·</span> Trinity GESE B1<br>Trofeo Smart Project 2019</p>
          </article>
        </div>
      </section>

      <section id="contatti" class="contact-section">
        <div class="section-wrap contact-inner">
          <p class="section-kicker"><span>04</span> / CONTATTI</p>
          <div class="contact-layout">
            <div>
              <h2>Hai un’idea<br>da mettere <em>in moto?</em></h2>
              <p class="contact-copy">Scrivimi: mi fa piacere parlare di prodotti web, tecnologia e nuove sfide.</p>
            </div>
            <div class="contact-links">
              <a class="contact-email" href="mailto:alfredsinameta00@gmail.com">alfredsinameta00@gmail.com <span aria-hidden="true">↗</span></a>
              <a href="tel:+393518170757">+39 351 817 0757 <span aria-hidden="true">↗</span></a>
              <a :href="cvUrl" target="_blank" rel="noreferrer">Scarica il CV <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <footer class="site-footer">
            <a class="brand footer-brand" href="#top">
              <span class="brand-mark">AS</span>
              <span class="brand-copy"><strong>ALFRED SINAMETA</strong><small>FULL STACK DEVELOPER</small></span>
            </a>
            <span>CECCANO, ITALIA <span class="footer-divider">/</span> 2026</span>
            <a href="#top" class="back-to-top">TORNA SU ↑</a>
          </footer>
        </div>
      </section>
    </main>
  </div>
</template>
