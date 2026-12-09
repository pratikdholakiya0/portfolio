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
    stack: ['Java', 'Spring Boot', 'Spring Cloud', 'SQL Optimization'],
    responsibilities: [],
  },
];

export const PROJECTS = [
  {
    title: 'Enterprise E-Commerce Platform',
    categories: ['Java & Spring', 'Backend', 'Full-Stack'],
    featured: true,
    description:
      'A scalable e-commerce platform built using Spring Boot, featuring robust REST APIs, efficient order processing, product and inventory management, secure authentication, and optimized database operations.',
    tech: [
      'Java 17',
      'Spring Boot',
      'PostgreSQL',
      'Redis',
      'Docker',
      'REST APIs',
    ],
    github: 'https://github.com/pratikdholakiya0/e-commerce-store',
  },
  {
    title: 'JobStream – Scalable Job Portal',
    categories: ['Java & Spring', 'Backend', 'Full-Stack'],
    featured: true,
    description:
      'A scalable job portal built using Spring Boot and React, featuring job postings, candidate profiles, resume uploads, application tracking, and real-time notifications through efficient REST APIs and secure authentication.',
    tech: [
      'Java',
      'Spring Boot',
      'MongoDB',
      'React',
      'REST APIs',
    ],
    github: 'https://github.com/pratikdholakiya0/JobPortalBackend',
  },
  {
    title: 'Online Compiler',
    categories: ['Java & Spring', 'Backend', 'Full-Stack'],
    featured: true,
    description:
      'A browser-based code compilation and execution platform supporting multiple programming languages, featuring isolated Docker-based execution environments, resource management, and real-time output. Deployed on AWS EC2 with Nginx reverse proxy and HTTPS.',
    tech: [
      'Java',
      'Spring Boot',
      'React',
      'Docker',
      'AWS EC2',
      'Nginx',
      'Linux',
      'REST APIs',
    ],
    github: '',
    demo: '',
  },
];

export const SKILLS = [
  {
    category: 'Core Java',
    items: ['Java 8 / 11 / 17', 'OOP', 'Design Patterns', 'Multithreading', 'Streams API'],
  },
  {
    category: 'Spring Ecosystem',
    items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'Spring Cloud'],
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
    language: 'Java · SpringBoot',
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
      'As a Java Developer Intern, Pratik developed scalable backend applications using Java and Spring Boot, streamlined deployment workflows, designed REST APIs, and optimized SQL queries to improve database performance and application efficiency.',
  },
  {
    tag: '@E-Commerce',
    question: 'How is the Enterprise E-Commerce Platform built?',
    answer:
      'Built using Java 17 and Spring Boot, featuring RESTful APIs for seamless application communication, PostgreSQL for reliable transactional data management, Redis for high-performance caching, and Docker for containerized deployment.',
  },
  {
    tag: '@JobStream',
    question: 'Tell me about JobStream – Scalable Job Portal.',
    answer:
      'A full-stack job portal built using Java, Spring Boot, MongoDB, and React, featuring efficient REST APIs, job postings, candidate profile management, resume uploads, application tracking, and real-time notifications.',
  },
  {
    tag: '@Compiler',
    question: 'Tell me about the Online Compiler.',
    answer:
      'A browser-based code compilation and execution platform built using Java, Spring Boot, React, and Docker, featuring multi-language support, isolated code execution environments, resource management, and real-time output. Deployed on AWS EC2 with Nginx as a reverse proxy and HTTPS for secure communication.',
  },
];
