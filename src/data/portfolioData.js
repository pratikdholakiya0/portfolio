export const PROFILE = {
  name: 'Pratik Dholakiya',
  handle: 'pratik.dev',
  role: 'Java & Backend Engineer',
  headline: 'Architecting Scalable Backend Systems.',
  availability: 'Open to Software Engineering & Java Backend Roles',
  email: 'dholakiya225@gmail.com',
  github: 'https://github.com/pratikdholakiya0',
  linkedin: 'https://linkedin.com/in/pratik-dholakiya',
  location: 'Bhavnagar, India',
  aboutParagraphs: [
    "I'm a Computer Engineering undergraduate and Java Developer focused on designing clean, resilient, and maintainable backend software. From Spring Boot microservices to event-driven pipelines with Apache Kafka, I care deeply about architecture that scales cleanly under load.",
    'My core stack centers on the Java & Spring ecosystem—Spring Boot, Spring Security, Spring Data JPA, and Hibernate—paired with relational and NoSQL databases like PostgreSQL, MySQL, MongoDB, and Redis.',
    "Beyond backend APIs, I enjoy shipping complete full-stack products with React and FastAPI, writing testable services, and exploring reactive programming and DevOps tooling.",
  ],
  highlights: [
    { value: '5+', label: 'Featured Projects', detail: 'Microservices, MERN & AI/ML' },
    { value: '7.87', label: 'Current CGPA', detail: 'B.Tech Computer Engineering' },
    { value: '40%', label: 'Query Speedup', detail: 'Zidio Development Internship' }
  ],
};

export const EXPERIENCE = [
  {
    role: 'Java Developer Intern',
    company: 'Zidio Development',
    period: 'Oct 2025 – Nov 2025',
    location: 'Remote',
    stack: ['Java', 'Spring Boot', 'Spring Cloud', 'SQL Optimization', 'Microservices'],
    responsibilities: [
      'Architected and developed microservices using Spring Boot and Spring Cloud.',
      'Led migration from monolithic to microservices architecture, reducing deployment time by 70%.',
      'Optimized database queries, resulting in a 40% performance improvement.',
    ],
  },
];

export const PROJECTS = [
  {
    title: 'Enterprise E-Commerce Platform',
    category: 'Java & Spring',
    featured: true,
    description:
      'Microservices-based e-commerce platform built using Spring Boot and Apache Kafka for scalable, decoupled service communication and high-throughput data handling.',
    tech: ['Java 17', 'Spring Boot', 'Apache Kafka', 'PostgreSQL', 'Redis', 'Docker'],
    github: 'https://github.com/pratikdholakiya0/e-commerce-store',
  },
  {
    title: 'JobStream – Scalable Job Portal',
    category: 'Java & Spring',
    featured: true,
    description:
      'Microservices-based job portal supporting job postings, candidate profiles, resume uploads, and real-time application notifications using event-driven architecture.',
    tech: ['Java', 'Spring Boot', 'Spring WebFlux', 'MongoDB', 'Apache Kafka', 'React'],
    github: 'https://github.com/pratikdholakiya0/JobPortalBackend',
  },
  {
    title: 'AI-Based Student Performance Evaluation System',
    category: 'AI / ML',
    featured: false,
    description:
      'Intelligent academic analytics platform that evaluates student performance using machine learning models, combining a Spring Boot backend with FastAPI ML endpoints for predictive scoring and recommendations.',
    tech: ['Java 21', 'Spring Boot', 'FastAPI', 'Python ML', 'MySQL', 'REST APIs'],
    github: 'https://github.com/code-cosmos-tech/student-performance-evaluation-system',
  },
  {
    title: 'Campus Care: Student Wellness Platform',
    category: 'Full-Stack',
    featured: false,
    description:
      'Full-stack MERN healthcare and academic support platform streamlining counseling appointment scheduling, featuring JWT authentication, emergency admin alerts via Nodemailer, and a wellness resource toolkit.',
    tech: ['MongoDB', 'Express.js', 'React (Vite)', 'Node.js', 'Framer Motion', 'JWT', 'Nodemailer'],
    github: 'https://github.com/code-cosmos-tech/campuscare',
  },
  {
    title: 'AgroCare AI: Yield Prediction Platform',
    category: 'AI / ML',
    featured: false,
    description:
      'AI-driven agricultural analytics platform built for farmers and FPOs to predict crop yields and deliver actionable soil health recommendations to maximize agricultural productivity.',
    tech: ['Python ML', 'FastAPI', 'React', 'Scikit-Learn', 'Pandas', 'PostgreSQL'],
    github: 'https://github.com/code-cosmos-tech/agrocare-ai',
    demo: 'https://agro-care-ai.vercel.app/',
  },
];

export const SKILLS = [
  {
    category: 'Core Java',
    items: ['Java 8 / 11 / 17', 'OOP', 'Design Patterns', 'Multithreading', 'Streams API'],
  },
  {
    category: 'Spring Ecosystem',
    items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'Spring Data JPA', 'Spring WebFlux', 'Hibernate', 'Spring Cloud'],
  },
  {
    category: 'Databases & Cache',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    category: 'Messaging & APIs',
    items: ['Apache Kafka', 'Microservices', 'REST APIs', 'WebSockets', 'Event-Driven Systems'],
  },
  {
    category: 'DevOps & Tooling',
    items: ['Docker', 'Git & GitHub', 'Maven', 'Gradle'],
  },
  {
    category: 'Testing & Frontend',
    items: ['JUnit', 'Mockito', 'REST Assured', 'React', 'Tailwind CSS', 'FastAPI'],
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology in Computer Engineering',
    institution: 'Government Engineering College, Bhavnagar',
    period: '2023 – 2027',
    gpa: '7.87',
  },
];

export const CERTIFICATIONS = [];

export const NAV_ITEMS = [
  { id: 'home', label: 'Workbench' },
  { id: 'explore', label: 'Explore' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const CODE_SNIPPETS = [
  {
    id: 'ecommerce',
    filename: 'OrderEventProducer.java',
    path: 'ecommerce-store > src > kafka > OrderEventProducer.java',
    language: 'Java 17 · Spring Boot',
    projectTitle: 'Enterprise E-Commerce Platform',
    autocomplete: {
      keyword: 'kafkaTemplate.send',
      options: [
        { label: 'kafkaTemplate.send("order-events", event)', detail: 'Publish async domain event' },
        { label: 'redisTemplate.opsForValue().set(...)', detail: 'Cache inventory state' },
        { label: 'orderRepository.save(order)', detail: 'Persist to PostgreSQL' },
      ],
    },
    lines: [
      '@Service',
      '@RequiredArgsConstructor',
      'public class OrderEventProducer {',
      '  private final KafkaTemplate<String, OrderEvent> kafkaTemplate;',
      '',
      '  public void publishOrderCreated(OrderEvent event) {',
      '    kafkaTemplate.send("order-events", event.getOrderId(), event);',
      '  }',
      '}',
    ],
  },
  {
    id: 'jobstream',
    filename: 'ApplicationStreamHandler.java',
    path: 'job-portal > reactive > ApplicationStreamHandler.java',
    language: 'Java · Spring WebFlux',
    projectTitle: 'JobStream – Scalable Job Portal',
    autocomplete: {
      keyword: 'Flux<Notification>',
      options: [
        { label: 'Flux.fromIterable(notifications)', detail: 'Non-blocking event stream' },
        { label: 'mongoTemplate.save(application)', detail: 'Reactive MongoDB write' },
        { label: 'kafkaReceiver.receive()', detail: 'Consume real-time alerts' },
      ],
    },
    lines: [
      '@RestController',
      '@RequestMapping("/api/v1/stream")',
      'public class ApplicationStreamHandler {',
      '  public Flux<ServerSentEvent<Alert>> streamAlerts(String candidateId) {',
      '    return alertService.subscribe(candidateId)',
      '      .map(alert -> ServerSentEvent.builder(alert).build());',
      '  }',
      '}',
    ],
  },
  {
    id: 'agrocare',
    filename: 'yield_predictor.py',
    path: 'agrocare-ai > api > yield_predictor.py',
    language: 'Python · FastAPI',
    projectTitle: 'AgroCare AI: Yield Prediction Platform',
    autocomplete: {
      keyword: 'model.predict',
      options: [
        { label: 'model.predict(features_df)', detail: 'Scikit-Learn crop yield inference' },
        { label: 'soil_advisor.recommend(npk)', detail: 'Generate soil health tips' },
        { label: 'JSONResponse(content=result)', detail: 'Return prediction payload' },
      ],
    },
    lines: [
      '@router.post("/predict-yield")',
      'async def predict_yield(payload: SoilMetrics):',
      '  features = pd.DataFrame([payload.model_dump()])',
      '  estimated_yield = float(model.predict(features)[0])',
      '  return {"predicted_ton_per_ha": round(estimated_yield, 2)}',
    ],
  },
];

export const ASK_PRATIK_PRESETS = [
  {
    tag: '@Zidio',
    question: 'What did Pratik achieve at Zidio Development?',
    answer:
      'As a Java Developer Intern (Oct–Nov 2025), Pratik architected Spring Boot & Spring Cloud microservices, led a monolith-to-microservices migration that cut deployment time by 70%, and optimized SQL queries for a 40% performance gain.',
  },
  {
    tag: '@E-Commerce',
    question: 'How is the Enterprise E-Commerce Platform built?',
    answer:
      'Built on Java 17 and Spring Boot microservices communicating asynchronously via Apache Kafka, backed by PostgreSQL for transactional data, Redis for fast caching, and Docker for containerized deployment.',
  },
  {
    tag: '@JobStream',
    question: 'Tell me about JobStream – Scalable Job Portal.',
    answer:
      'An event-driven job portal using Java, Spring Boot, Spring WebFlux, MongoDB, Apache Kafka, and React to handle job postings, candidate profiles, resume uploads, and real-time application notifications.',
  },
  {
    tag: '@CampusCare',
    question: 'What powers Campus Care?',
    answer:
      'A full-stack MERN wellness & academic support app (MongoDB, Express, React Vite, Node.js) with JWT auth, counseling appointment scheduling, Framer Motion UI, and emergency admin alerts via Nodemailer.',
  },
  {
    tag: '@AgroCare',
    question: 'Is AgroCare AI live to test?',
    answer:
      'Yes! AgroCare AI predicts crop yields using FastAPI, Scikit-Learn, Pandas, React, and PostgreSQL, and is deployed live at https://agro-care-ai.vercel.app/.',
  },
];
