<script setup lang="ts">
import { ref } from 'vue'
import importedCvUrl from '~/assets/Alfred_Sinameta_CV_2026.pdf?url'

const cvUrl = importedCvUrl.replace(/\?t=\d+$/, '')
const theme = useState<'light' | 'dark'>('portfolio-theme', () => 'light')
const selectedWorkflow = ref(0)
const expandedExperience = ref<number | null>(0)

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

useSeoMeta({
  title: 'Alfred Sinameta — Full Stack Developer',
  description: 'Sviluppatore full stack a Ceccano, Italia. Creo applicazioni web e API, dal frontend all’infrastruttura.'
})

const workflowSteps = [
  {
    name: 'Frontend',
    title: 'L’esperienza',
    stack: 'Next.js · Vue.js',
    description: 'Progetto interfacce accessibili, curate e veloci, con attenzione a chi le usa.'
  },
  {
    name: 'Backend',
    title: 'La logica',
    stack: 'Node.js · API',
    description: 'Collego l’interfaccia a servizi affidabili e API pensate per crescere.'
  },
  {
    name: 'Infrastruttura',
    title: 'La consegna',
    stack: 'Docker · Linux',
    description: 'Porto il prodotto in produzione, curando ambienti, deploy e manutenzione.'
  }
]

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
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2.5-14-3 18" />
          </svg>
        </span>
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

      <button
        class="theme-toggle"
        type="button"
        :aria-pressed="theme === 'dark'"
        :aria-label="theme === 'light' ? 'Attiva il tema scuro, con una sorpresa visiva' : 'Attiva il tema chiaro'"
        :title="theme === 'light' ? 'Il tema scuro riserva una sorpresa visiva.' : 'Torna al tema chiaro.'"
        @click="toggleTheme"
      >
        <svg v-if="theme === 'light'" class="theme-toggle-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
        </svg>
        <svg v-else class="theme-toggle-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
        <span class="theme-toggle-label">{{ theme === 'light' ? 'TEMA SCURO' : 'TEMA CHIARO' }}</span>
      </button>

      <a class="header-link" :href="cvUrl" target="_blank" rel="noreferrer">
        Apri il CV <span aria-hidden="true">↗</span>
      </a>
    </header>

    <main>
      <section class="hero section-wrap" aria-labelledby="hero-title">
        <div class="hero-copy">
          <p class="eyebrow"><span class="availability-dot" /> DISPONIBILE A NUOVE SFIDE <span class="eyebrow-location">· CECCANO</span></p>
          <h1 id="hero-title">Costruisco<br>prodotti web<br><span>end to end.</span></h1>
          <p class="hero-description">
            Sviluppo applicazioni web e API, seguendo ogni passaggio:
            dall’interfaccia all’infrastruttura.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="#percorso">Esplora il percorso <span aria-hidden="true">↓</span></a>
            <a class="text-link" href="mailto:alfredsinameta00@gmail.com">Parliamone <span aria-hidden="true">↗</span></a>
          </div>
          <div class="hero-meta">
            <span>CECCANO, ITALIA</span>
            <span>WEB / API / INFRASTRUTTURA</span>
          </div>
        </div>

        <div class="hero-visual" role="group" aria-label="Esplora il mio flusso di lavoro">
          <div class="visual-caption"><span>SYSTEM MAP / FULL STACK</span><span>01 — 03</span></div>
          <span class="visual-stamp" aria-hidden="true">FULL<br>STACK</span>
          <div class="flow-card">
            <div class="flow-heading"><span>IL FLUSSO DI UN PRODOTTO</span><span class="flow-live"><i /> END TO END</span></div>
            <p class="flow-intro">Dal browser all’infrastruttura.</p>
            <template v-for="(step, index) in workflowSteps" :key="step.name">
              <button
                type="button"
                class="flow-step"
                :class="{ 'is-active': selectedWorkflow === index }"
                :aria-pressed="selectedWorkflow === index"
                @click="selectedWorkflow = index"
              >
                <span class="flow-number">0{{ index + 1 }}</span>
                <span class="flow-step-copy"><small>{{ step.name }}</small><strong>{{ step.title }}</strong></span>
                <span class="flow-stack" aria-hidden="true">+</span>
              </button>
            </template>
            <p class="flow-insight" aria-live="polite">{{ workflowSteps[selectedWorkflow].description }}</p>
            <div class="flow-footer"><span>{{ workflowSteps[selectedWorkflow].stack }}</span><span>0{{ selectedWorkflow + 1 }} / 03</span></div>
          </div>
        </div>
      </section>

      <section class="intro-strip" aria-label="In breve">
        <div class="strip-inner">
          <p><span class="strip-label">FOCUS</span> WEB APP <b>✳</b> API <b>✳</b> INFRASTRUTTURA</p>
          <p><span class="strip-label">BASE</span> CECCANO, ITALIA <b>✳</b> 42 ROMA LUISS</p>
          <p><span class="strip-label">LINGUE</span> ITALIANO <b>✳</b> INGLESE B1</p>
        </div>
      </section>

      <section id="percorso" class="section-wrap experience-section">
        <div class="section-heading">
          <div>
            <p class="section-kicker"><span>01</span> / IL PERCORSO</p>
            <h2>Esperienza<br>fatta di <em>progetti.</em></h2>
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
                <button
                  type="button"
                  class="job-disclosure"
                  :aria-label="`${expandedExperience === index ? 'Nascondi' : 'Mostra'} i dettagli di ${job.company}`"
                  :aria-expanded="expandedExperience === index"
                  :aria-controls="`experience-details-${index}`"
                  @click="expandedExperience = expandedExperience === index ? null : index"
                >
                  <span class="job-arrow" aria-hidden="true">{{ expandedExperience === index ? '−' : '+' }}</span>
                </button>
              </div>
              <div :id="`experience-details-${index}`" v-show="expandedExperience === index">
                <ul>
                  <li v-for="detail in job.details" :key="detail">{{ detail }}</li>
                </ul>
                <p class="job-stack">{{ job.stack }}</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="stack" class="stack-section">
        <div class="section-wrap">
          <div class="section-heading stack-heading">
            <div>
              <p class="section-kicker"><span>02</span> / LA CASSETTA DEGLI ATTREZZI</p>
              <h2>Scelgo gli strumenti.<br><em>Risolvo problemi.</em></h2>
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
            <h2>Le basi, poi<br><em>sempre avanti.</em></h2>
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
              <h2>Hai un’idea?<br>Facciamola<br><em>funzionare.</em></h2>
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
              <span class="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2.5-14-3 18" />
                </svg>
              </span>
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
