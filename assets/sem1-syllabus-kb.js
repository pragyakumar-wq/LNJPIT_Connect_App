/**
 * LNJPIT Connect — B. Tech 1st Semester (Group-A, Batch 2026–2030) + Group-B Revised 100105
 * Complete Syllabus Knowledge Base for LNJPIT AI
 *
 * Covers all 10 Group-A courses (20 Credits):
 *   100102  Engineering Mathematics - I (3 Cr)
 *   100104  Engineering Physics (3 Cr)
 *   100105  Introduction to AI — Group-A (3 Cr) [+ Group-B Revised 100105]
 *   100108  Computer Fundamentals & Emerging Technologies (3 Cr)
 *   100109  Universal Human Values (2 Cr)
 *   100110  Essence of Indian Constitution (0 Cr / Non-credit)
 *   100111  Basics of Electrical & Electronics Engineering (3 Cr)
 *   100104P Engineering Physics Lab (1 Cr, 12 Experiments)
 *   100111P BEEE Lab (1 Cr, 16 Experiments)
 *   100112P Programming for Problem Solving Lab (1 Cr, 17 Experiments)
 */
(function (global) {
  'use strict';

  const META = {
    program: 'B. Tech (1st Semester)',
    group: 'GROUP-A',
    batch: '2026–2030',
    totalCredits: 20,
    branches: [
      'Computer Science & Engineering (CSE)',
      'CSE (Artificial Intelligence)',
      'CSE (Cyber Security)',
      'CSE (Data Science)',
      'CSE (AI & Machine Learning)',
      'CSE (IoT)',
      'CSE (IoT & Cyber Security incl. Blockchain)',
      'CSE (Networks)',
      'Information Technology (IT)',
      '3-D Animation & Graphics',
      'Mathematics & Computing'
    ]
  };

  const COURSES = [
    // 1. Engineering Mathematics - I
    {
      code: '100102',
      shortName: 'Engineering Maths-I',
      title: 'Engineering Mathematics - I',
      group: 'Group-A',
      type: 'Theory',
      ltp: '3-0-0-3',
      credits: 3,
      aliases: [
        '100102', 'engineering mathematics', 'engineering maths', 'maths 1', 'math 1',
        'maths-1', 'math-1', 'maths i', 'math i', 'm1', 'mathematics', 'maths', 'math'
      ],
      courseOutcomes: [
        'CO1: Apply matrix operations, linear dependence, eigenvalues/eigenvectors, Cayley-Hamilton theorem, and diagonalization.',
        'CO2: Apply single-variable differential calculus, mean value theorems, L\'Hopital\'s rule, and curvature.',
        'CO3: Use partial derivatives, Euler\'s theorem, Taylor/Maclaurin series, and Lagrange multipliers for multivariable optimization.',
        'CO4: Evaluate double/triple integrals (Cartesian, polar, spherical, cylindrical) and Beta/Gamma/Elliptic functions.',
        'CO5: Apply vector calculus (gradient, divergence, curl) and Green\'s, Stokes\', and Gauss divergence theorems.'
      ],
      units: [
        {
          number: 1,
          title: 'Basic Linear Algebra',
          hours: 8,
          outcome: 'CO1',
          topics: [
            'Rank of a matrix, Echelon form and Normal form',
            'Linear dependence and independence of vectors in R^n',
            'Consistency of linear systems of equations',
            'Eigenvalues and Eigenvectors',
            'Cayley-Hamilton theorem and its applications',
            'Diagonalization of matrices, Quadratic forms and Canonical forms'
          ],
          keywords: ['linear algebra', 'rank', 'echelon', 'normal form', 'linear dependence', 'consistency', 'eigenvalue', 'eigenvector', 'cayley-hamilton', 'cayley hamilton', 'diagonalization', 'quadratic form', 'canonical form', 'matrix']
        },
        {
          number: 2,
          title: 'Differential Calculus (Single Variable)',
          hours: 8,
          outcome: 'CO2',
          topics: [
            'Leibnitz theorem for nth derivative',
            'Rolle\'s Theorem, Lagrange\'s and Cauchy\'s Mean Value Theorems',
            'Indeterminate forms and L\'Hopital\'s Rule',
            'Tangents, Normals, and Curvature of plane curves'
          ],
          keywords: ['single variable', 'leibnitz', 'rolle', 'lagrange mean value', 'cauchy', 'mvt', 'mean value theorem', 'l hopital', 'lhopital', 'indeterminate', 'tangent', 'normal', 'curvature']
        },
        {
          number: 3,
          title: 'Differential Calculus (Several Variables)',
          hours: 9,
          outcome: 'CO3',
          topics: [
            'Limit, continuity, and partial differentiation of multivariable functions',
            'Euler\'s theorem on homogeneous functions',
            'Taylor\'s and Maclaurin\'s series for functions of two variables',
            'Maxima and minima of functions of two variables',
            'Method of Lagrange Multipliers'
          ],
          keywords: ['several variables', 'partial derivative', 'partial differentiation', 'euler theorem', 'homogeneous', 'taylor', 'maclaurin', 'maxima', 'minima', 'lagrange multiplier']
        },
        {
          number: 4,
          title: 'Integral Calculus',
          hours: 9,
          outcome: 'CO4',
          topics: [
            'Differentiation under the integral sign (Leibnitz rule)',
            'Double integrals, change of order of integration, polar coordinates',
            'Triple integrals in Cartesian, spherical, and cylindrical coordinates',
            'Beta, Gamma, and Elliptic functions'
          ],
          keywords: ['integral calculus', 'double integral', 'triple integral', 'change of order', 'polar', 'spherical', 'cylindrical', 'beta function', 'gamma function', 'elliptic']
        },
        {
          number: 5,
          title: 'Vector Calculus',
          hours: 8,
          outcome: 'CO5',
          topics: [
            'Scalar and vector point functions, Gradient and Directional derivative',
            'Divergence and Curl of a vector field',
            'Line, surface, and volume integrals',
            'Green\'s Theorem, Stokes\' Theorem, and Gauss Divergence Theorem'
          ],
          keywords: ['vector calculus', 'gradient', 'directional derivative', 'divergence', 'curl', 'green theorem', 'stokes theorem', 'gauss divergence']
        }
      ],
      books: [
        'B. S. Grewal — Higher Engineering Mathematics (Khanna Publishers, 44th Ed)',
        'B. V. Ramana — Higher Engineering Mathematics (Tata McGraw-Hill, 11th Ed)',
        'Erwin Kreyszig — Advanced Engineering Mathematics (Wiley, 10th Ed)',
        'N. P. Bali & Manish Goyal — A Textbook of Engineering Mathematics (13th Ed)',
        'John Bird — Higher Engineering Mathematics (Routledge)'
      ]
    },

    // 2. Engineering Physics
    {
      code: '100104',
      shortName: 'Engineering Physics',
      title: 'Engineering Physics',
      group: 'Group-A',
      type: 'Theory',
      ltp: '3-0-0-3',
      credits: 3,
      aliases: [
        '100104', 'engineering physics', 'physics', 'phy', 'ep'
      ],
      courseOutcomes: [
        'CO1: Explain wave optics phenomena including interference, diffraction, and polarization.',
        'CO2: Describe principles and engineering applications of lasers and optical fibers.',
        'CO3: Apply electromagnetic laws, Maxwell\'s equations, and wave propagation concepts.',
        'CO4: Solve fundamental quantum mechanics problems using the Schrödinger equation.',
        'CO5: Explain semiconductor physics, optoelectronic devices, Hall effect, and nano-materials.'
      ],
      units: [
        {
          number: 1,
          title: 'Wave Optics',
          hours: 8,
          outcome: 'CO1',
          topics: [
            'Interference of light, Newton\'s Rings, Michelson Interferometer',
            'Fraunhofer diffraction at single slit, double slit, and circular aperture',
            'Diffraction grating, Rayleigh criterion, and resolving power',
            'Polarization of light, double refraction, and Nicol Prism'
          ],
          keywords: ['wave optics', 'interference', 'newton ring', 'newtons ring', 'michelson', 'fraunhofer', 'diffraction', 'grating', 'rayleigh', 'resolving power', 'polarization', 'nicol prism']
        },
        {
          number: 2,
          title: 'Lasers & Optical Fiber',
          hours: 8,
          outcome: 'CO2',
          topics: [
            'Spontaneous and stimulated emission, Einstein A & B coefficients',
            'Population inversion, pumping mechanisms, optical resonator',
            'Ruby laser, He-Ne laser, and Semiconductor laser',
            'Optical fiber: Total Internal Reflection (TIR), Acceptance angle, Numerical Aperture (NA), attenuation, and fiber-optic sensors'
          ],
          keywords: ['laser', 'optical fiber', 'einstein coefficient', 'population inversion', 'pumping', 'resonator', 'ruby laser', 'he-ne', 'semiconductor laser', 'tir', 'acceptance angle', 'numerical aperture', 'attenuation']
        },
        {
          number: 3,
          title: 'Electromagnetism & Propagation of Waves',
          hours: 8,
          outcome: 'CO3',
          topics: [
            'Gauss\'s Law in electrostatics and dielectrics',
            'Magnetic materials: diamagnetic, paramagnetic, and ferromagnetic materials',
            'Maxwell\'s Equations in differential and integral forms',
            'Electromagnetic wave propagation and Poynting Theorem'
          ],
          keywords: ['electromagnetism', 'gauss law', 'dielectric', 'diamagnetic', 'paramagnetic', 'ferromagnetic', 'maxwell', 'em wave', 'poynting']
        },
        {
          number: 4,
          title: 'Quantum Mechanics',
          hours: 8,
          outcome: 'CO4',
          topics: [
            'De-Broglie matter waves and Heisenberg\'s Uncertainty Principle',
            'Physical significance of wave function',
            'Time-dependent and time-independent Schrödinger wave equations',
            'Particle in a 1D potential box and Quantum Tunneling'
          ],
          keywords: ['quantum', 'de-broglie', 'de broglie', 'heisenberg', 'uncertainty', 'wave function', 'schrodinger', 'schrödinger', '1d box', 'potential box', 'tunneling']
        },
        {
          number: 5,
          title: 'Semiconductors & Nano-materials',
          hours: 10,
          outcome: 'CO5',
          topics: [
            'Band structure of solids, Intrinsic and extrinsic semiconductors (P-type & N-type)',
            'Drift current, Diffusion current, and Fermi level',
            'P-N junction diode, Photodiode, LED, and Solar cell',
            'Hall Effect and its applications',
            'Introduction to Nanoscience, 0D Quantum Dots, and 1D Nanowires'
          ],
          keywords: ['semiconductor', 'band structure', 'intrinsic', 'extrinsic', 'fermi level', 'drift', 'diffusion', 'photodiode', 'led', 'solar cell', 'hall effect', 'nano', 'quantum dot', 'nanowire']
        }
      ],
      books: [
        'Ajay Ghatak — Optics',
        'O. Svelto — Principles of Lasers',
        'D. J. Griffiths — Introduction to Electrodynamics & Introduction to Quantum Mechanics',
        'S. O. Kasap — Principles of Electronic Materials and Devices',
        'Donald A. Neamen — Semiconductor Physics and Devices',
        'Sulabha K. Kulkarni — Nanotechnology: Principles and Practices',
        'S. K. Roy — Engineering Physics',
        'Kumari Mamta & Raj Kumar Singh — Engineering Physics'
      ]
    },

    // 3. Introduction to AI (Group-A)
    {
      code: '100105',
      shortName: 'Introduction to AI (Group-A)',
      title: 'Introduction to AI (Group-A)',
      group: 'Group-A',
      type: 'Theory',
      ltp: '3-0-0-3',
      credits: 3,
      aliases: [
        '100105', 'introduction to ai', 'intro to ai', 'artificial intelligence',
        'ai syllabus', 'ai group a', 'group a ai', 'ai'
      ],
      courseOutcomes: [
        'CO1: Understand AI foundations, PEAS descriptions, environments, and intelligent agent architectures.',
        'CO2: Formulate and solve problems using uninformed, informed, local, adversarial, and CSP search algorithms.',
        'CO3: Represent knowledge and perform inference using propositional/predicate logic, chaining, frames, and semantic networks.',
        'CO4: Apply probabilistic reasoning, Bayes\' theorem, Bayesian networks, and fuzzy logic under uncertainty.',
        'CO5: Explain core machine learning paradigms, neural networks, NLP, computer vision, and responsible AI.'
      ],
      units: [
        {
          number: 1,
          title: 'Introduction to AI',
          hours: 8,
          outcome: 'CO1',
          topics: [
            'History and foundations of AI (Philosophy, Mathematics, Cognitive Science)',
            'Intelligent agents and PEAS (Performance, Environment, Actuators, Sensors)',
            'Types of environments (observable, deterministic, episodic, static, discrete)',
            'Agent types: Simple reflex, Model-based, Goal-based, Utility-based, and Learning agents'
          ],
          keywords: ['peas', 'intelligent agent', 'reflex agent', 'model-based', 'goal-based', 'utility-based', 'learning agent', 'environment types', 'cognitive science']
        },
        {
          number: 2,
          title: 'Problem Solving by Search',
          hours: 9,
          outcome: 'CO2',
          topics: [
            'State-space representation and problem formulation',
            'Uninformed search: BFS, DFS, Uniform Cost Search (UCS), Depth-Limited Search (DLS), Iterative Deepening Search (IDS)',
            'Informed search: Greedy Best-First Search, A* Search, Admissibility & Consistency of heuristics',
            'Local search: Hill Climbing, Simulated Annealing',
            'Adversarial search & CSP: Minimax, Alpha-Beta Pruning, Constraint Satisfaction Problems & Backtracking'
          ],
          keywords: ['state space', 'bfs', 'dfs', 'ucs', 'dls', 'ids', 'best-first', 'a*', 'a star', 'heuristic', 'admissibility', 'hill climbing', 'simulated annealing', 'minimax', 'alpha-beta', 'alpha beta', 'csp', 'backtracking', 'adversarial']
        },
        {
          number: 3,
          title: 'Knowledge Representation & Reasoning',
          hours: 8,
          outcome: 'CO3',
          topics: [
            'Propositional logic and Resolution',
            'First-Order Predicate Logic (FOPL) and quantifiers',
            'Forward chaining and Backward chaining',
            'Semantic networks, Frames, and Rule-based systems'
          ],
          keywords: ['knowledge representation', 'propositional logic', 'resolution', 'predicate logic', 'fopl', 'quantifier', 'forward chaining', 'backward chaining', 'semantic network', 'frames', 'rule-based']
        },
        {
          number: 4,
          title: 'Reasoning Under Uncertainty',
          hours: 7,
          outcome: 'CO4',
          topics: [
            'Probability review and conditional probability',
            'Bayes\' Theorem and probabilistic inference',
            'Bayesian Networks',
            'Fuzzy Logic, fuzzy sets, and Certainty Factors'
          ],
          keywords: ['uncertainty', 'bayes theorem', 'bayesian network', 'fuzzy logic', 'fuzzy set', 'certainty factor']
        },
        {
          number: 5,
          title: 'Introduction to ML & AI Applications',
          hours: 10,
          outcome: 'CO5',
          topics: [
            'Supervised, Unsupervised, and Reinforcement Learning',
            'Linear Regression, k-NN, Decision Trees, and k-Means Clustering',
            'Perceptron and Artificial Neural Networks (ANN)',
            'NLP, Computer Vision, Expert Systems, and Robotics',
            'AI Ethics, Bias, Responsible AI, and UN SDGs'
          ],
          keywords: ['linear regression', 'knn', 'k-nn', 'decision tree', 'k-means', 'kmeans', 'perceptron', 'ann', 'neural network', 'nlp', 'computer vision', 'expert system', 'robotics', 'sdg']
        }
      ],
      books: [
        'Stuart Russell & Peter Norvig — Artificial Intelligence: A Modern Approach (4th Ed)',
        'Saptarsi Goswami, Amit Kumar Das & Amlan Chakrabarti — AI for Everyone',
        'Dan W. Patterson — Introduction to Artificial Intelligence and Expert Systems',
        'Elaine Rich, Kevin Knight & Shivashankar B. Nair — Artificial Intelligence',
        'Sahu, Dash, Kolhe & Devarajan — Artificial Intelligence',
        'Dhairya Parikh — Artificial Intelligence'
      ]
    },

    // 3B. Introduction to AI (Group-B Revised — preserved from previous PDF)
    {
      code: '100105-B',
      shortName: 'Introduction to AI (Group-B Revised)',
      title: 'Introduction to AI — Group-B (Revised Syllabus)',
      group: 'Group-B (Revised)',
      type: 'Theory',
      ltp: '3-0-0-3',
      credits: 3,
      aliases: [
        '100105-b', '100105 group b', 'group b ai', 'ai group b', 'revised ai', 'revised 100105'
      ],
      courseOutcomes: [
        'CO1: Differentiate conventional rule-based computation from data-driven paradigms across engineering domains.',
        'CO2: Formulate real-world multidisciplinary problems into classification, regression, and clustering tasks.',
        'CO3: Apply structured prompt engineering strategies (RTF, Zero/Few-shot) with Generative AI & Foundation Models.',
        'CO4: Examine AI deployment across India\'s DPI (IndiaAI Mission, Bhashini, UPI, AgriStack, ABDM) and core industries.',
        'CO5: Apply responsible AI principles (DPDP Act 2023, Green AI, deepfake checks, agentic AI oversight).'
      ],
      units: [
        {
          number: 1,
          title: 'Foundations of AI & Data-Driven Thinking',
          hours: 8,
          outcome: 'CO1',
          topics: [
            'Narrow AI (ANI) vs General AI (AGI)',
            'Rule-based programming (Data + Rules = Output) vs ML (Data + Output = Rules)',
            'The AI Triad (Big Data, GPUs, Algorithms), Digitizing World (pixels, waveforms, tokens), AI Lifecycle'
          ],
          keywords: ['ani', 'agi', 'ai triad', 'digitizing', 'ai lifecycle', 'paradigm shift']
        },
        {
          number: 2,
          title: 'Core Learning Paradigms & Decision Making',
          hours: 8,
          outcome: 'CO2',
          topics: [
            'Supervised, Unsupervised & Reinforcement learning intuition',
            'Classification vs Regression, Clustering, Decision Tree flowcharts',
            'Overfitting (learning vs memorizing) and False Alarms vs Missed Dangers'
          ],
          keywords: ['false alarm', 'missed danger', 'overfitting', 'concrete crack', 'electrical load']
        },
        {
          number: 3,
          title: 'The Generative AI & Prompt Engineering',
          hours: 8,
          outcome: 'CO3',
          topics: [
            'Generative Foundation Models, LLMs as next-word prediction engines & context windows',
            'AI Hallucinations and fact-checking',
            'Prompt Engineering: Role-Task-Format (RTF), Zero-shot, One-shot, Few-shot, Multimodal AI & Academic Integrity'
          ],
          keywords: ['generative ai', 'llm', 'hallucination', 'prompt engineering', 'rtf', 'zero-shot', 'few-shot', 'context window', 'multimodal']
        },
        {
          number: 4,
          title: 'India\'s AI Landscape & Multidisciplinary Applications',
          hours: 8,
          outcome: 'CO4',
          topics: [
            'NITI Aayog AIForAll, IndiaAI Mission, Sovereign datasets',
            'Project Bhashini & AI4Bharat vernacular inclusion',
            'AI in DPI: UPI fraud detection, AgriStack, ABDM; Case Template across Manufacturing, Civil, Electrical, Chemical, Healthcare'
          ],
          keywords: ['indiaai', 'aiforall', 'bhashini', 'ai4bharat', 'dpi', 'upi', 'agristack', 'abdm', 'case template']
        },
        {
          number: 5,
          title: 'Responsible AI & Future Horizons',
          hours: 8,
          outcome: 'CO5',
          topics: [
            'Algorithmic Bias & Fairness, Deepfakes/Voice Cloning & 1930 National Cyber Crime Reporting Portal',
            'DPDP Act 2023 & DPDP Rules 2025 (Data Principals, Data Fiduciaries)',
            'Green AI (energy, water, e-waste), Agentic AI, Physical AI/Robotics, Edge AI, Digital Twins & Case Clinic'
          ],
          keywords: ['dpdp', 'data principal', 'data fiduciary', 'deepfake', '1930', 'green ai', 'agentic ai', 'digital twin', 'case clinic']
        }
      ],
      books: [
        'Saptarsi Goswami, Amit Kumar Das & Amlan Chakrabarti — AI for Everyone (Pearson, 1st Ed, 2024)',
        'Melanie Mitchell — Artificial Intelligence: A Guide for Thinking Humans'
      ]
    },

    // 4. Computer Fundamentals & Emerging Technologies
    {
      code: '100108',
      shortName: 'Computer Fundamentals (CFET)',
      title: 'Computer Fundamentals & Emerging Technologies',
      group: 'Group-A',
      type: 'Theory',
      ltp: '3-0-0-3',
      credits: 3,
      aliases: [
        '100108', 'computer fundamentals', 'cfet', 'emerging technologies', 'cf', 'computer fundamental'
      ],
      courseOutcomes: [
        'CO1: Explain computer hardware architecture, memory hierarchy, Von-Neumann model, and programming language translators.',
        'CO2: Perform number system conversions, binary arithmetic, 1\'s/2\'s complement, and ASCII/Unicode encoding.',
        'CO3: Compare system/application software, OS types, process/memory management, and file systems.',
        'CO4: Describe network topologies, networking devices, IP addressing, and Internet protocols.',
        'CO5: Summarize emerging technologies including IoT, Cybersecurity, AI/ML, Blockchain, and Data Science.'
      ],
      units: [
        {
          number: 1,
          title: 'Fundamentals of Computer Systems',
          hours: 8,
          outcome: 'CO1',
          topics: [
            'Classification of computers, CPU, Motherboard, and Von-Neumann Architecture',
            'Memory hierarchy: Registers, Cache, Primary and Secondary memory',
            'Machine language, Assembly language, High-Level Languages (HLL)',
            'Compiler vs Interpreter'
          ],
          keywords: ['von neumann', 'von-neumann', 'memory hierarchy', 'registers', 'cache', 'motherboard', 'compiler', 'interpreter', 'assembly', 'cpu']
        },
        {
          number: 2,
          title: 'Data Representation',
          hours: 8,
          outcome: 'CO2',
          topics: [
            'Number systems: Decimal, Binary, Octal, Hexadecimal and inter-conversions',
            'Binary arithmetic (addition, subtraction, multiplication)',
            '1\'s complement and 2\'s complement representation',
            'Character encoding: ASCII and Unicode'
          ],
          keywords: ['data representation', 'binary', 'octal', 'hexadecimal', '1s complement', '2s complement', 'complement', 'ascii', 'unicode']
        },
        {
          number: 3,
          title: 'Computer Software & Operating Systems',
          hours: 9,
          outcome: 'CO3',
          topics: [
            'System software vs Application software',
            'OS types: Batch, Time-sharing, Distributed, and Real-time OS',
            'Process management and Memory management basics',
            'CLI vs GUI; Windows, Linux, and macOS file systems'
          ],
          keywords: ['operating system', 'os', 'batch os', 'time-sharing', 'real-time os', 'process management', 'memory management', 'cli', 'gui', 'linux', 'file system']
        },
        {
          number: 4,
          title: 'Computer Networks & Internet Basics',
          hours: 9,
          outcome: 'CO4',
          topics: [
            'Transmission media; LAN, MAN, WAN',
            'Network topologies: Star, Bus, Ring, Mesh',
            'Networking devices: Hub, Switch, Router, Modem, Gateway',
            'IP addressing, TCP/UDP, HTTP, FTP, DNS, URL, and Client-Server architecture'
          ],
          keywords: ['computer network', 'lan', 'wan', 'man', 'topology', 'star', 'bus', 'ring', 'mesh', 'hub', 'switch', 'router', 'modem', 'gateway', 'tcp', 'udp', 'http', 'ftp', 'dns', 'client-server']
        },
        {
          number: 5,
          title: 'Emerging Technologies',
          hours: 8,
          outcome: 'CO5',
          topics: [
            'Internet of Things (IoT): Smart homes and smart cities',
            'Cyber Security fundamentals and CIA Triad (Confidentiality, Integrity, Availability)',
            'AI agents and ML paradigms overview',
            'Blockchain fundamentals: hashing and decentralization',
            'Data Science lifecycle'
          ],
          keywords: ['emerging tech', 'iot', 'smart home', 'cyber security', 'cybersecurity', 'cia triad', 'blockchain', 'hashing', 'decentralization', 'data science lifecycle']
        }
      ],
      books: [
        'P. K. Sinha & Priti Sinha — Computer Fundamentals',
        'Peter Norton — Introduction to Computers',
        'Charles M. Gilmore — Microprocessors / Computer Fundamentals',
        'Silberschatz, Galvin & Gagne — Operating System Concepts',
        'Behrouz A. Forouzan — Data Communications and Networking',
        'Amita Kapoor & Vinay Chopra — Emerging Technologies',
        'Mayank Bhushan et al — Fundamentals of Cyber Security / Emerging Tech',
        'Melanie Mitchell — Artificial Intelligence: A Guide for Thinking Humans'
      ]
    },

    // 5. Universal Human Values
    {
      code: '100109',
      shortName: 'Universal Human Values (UHV)',
      title: 'Universal Human Values',
      group: 'Group-A',
      type: 'Theory',
      ltp: '2-0-0-2',
      credits: 2,
      aliases: [
        '100109', 'universal human values', 'uhv', 'human values'
      ],
      courseOutcomes: [
        'CO1: Practice self-exploration to distinguish right understanding, happiness, and prosperity.',
        'CO2: Understand the co-existence of the Self (I) and Body and their distinct needs.',
        'CO3: Identify foundational values in human relationships and harmony in family and society.',
        'CO4: Understand interconnectedness and harmony across the four orders of nature and existence.',
        'CO5: Apply humanistic universal order and natural acceptance to professional engineering ethics.'
      ],
      units: [
        {
          number: 1,
          title: 'Self-Exploration, Happiness & Prosperity',
          hours: 5,
          outcome: 'CO1',
          topics: [
            'Need, basic guidelines, content and process for Value Education',
            'Self-exploration: Natural Acceptance and Experiential Validation',
            'Continuous Happiness and Prosperity as basic human aspirations'
          ],
          keywords: ['self-exploration', 'self exploration', 'value education', 'happiness', 'prosperity', 'natural acceptance']
        },
        {
          number: 2,
          title: 'Relationship, Physical Facility & Human Being',
          hours: 5,
          outcome: 'CO2',
          topics: [
            'Right Understanding, Relationship, and Physical Facility (priority order)',
            'Human being as co-existence of the sentient "I" (Self) and the material "Body"',
            'Needs of Self vs Body, Sanyam and Health'
          ],
          keywords: ['physical facility', 'self and body', 'sanyam', 'co-existence']
        },
        {
          number: 3,
          title: 'Values in Human Relationships & Harmony in Society',
          hours: 5,
          outcome: 'CO3',
          topics: [
            'Harmony in the family — Trust (Vishwas) and Respect (Samman) as foundational values',
            'Nine feelings in human-to-human relationship',
            'Harmony in society: Comprehensive Human Goal and Universal Human Order'
          ],
          keywords: ['vishwas', 'samman', 'trust', 'respect', 'harmony in family', 'harmony in society', 'comprehensive human goal']
        },
        {
          number: 4,
          title: 'Harmony in Nature & Existence',
          hours: 6,
          outcome: 'CO4',
          topics: [
            'Interconnectedness and mutual fulfillment among the four orders of nature (Material, Pranic, Animal, Human)',
            'Recyclability and self-regulation in nature',
            'Existence as co-existence of mutually interacting units in all-pervasive space'
          ],
          keywords: ['four orders', '4 orders', 'harmony in nature', 'all-pervasive space', 'recyclability']
        },
        {
          number: 5,
          title: 'Implications on Professional Ethics',
          hours: 7,
          outcome: 'CO5',
          topics: [
            'Natural acceptance of human values and definitiveness of ethical human conduct',
            'Basis for Humanistic Education, Humanistic Constitution, and Humanistic Universal Order',
            'Competence in professional ethics and transition strategies towards a value-based life'
          ],
          keywords: ['professional ethics', 'humanistic education', 'humanistic constitution', 'universal order', 'ethical human conduct']
        }
      ],
      books: [
        'R. R. Gaur, R. Asthana & G. P. Bagaria — A Foundation Course in Human Values and Professional Ethics (Excel Books)'
      ]
    },

    // 6. Essence of Indian Constitution
    {
      code: '100110',
      shortName: 'Indian Constitution (EIC)',
      title: 'Essence of Indian Constitution',
      group: 'Group-A',
      type: 'Theory',
      ltp: '3-0-0-0',
      credits: 0,
      aliases: [
        '100110', 'essence of indian constitution', 'indian constitution', 'constitution', 'eic'
      ],
      courseOutcomes: [
        'CO1: Explain the historical background, salient features, and Preamble of the Indian Constitution.',
        'CO2: Analyze Fundamental Rights (Part-III) and Fundamental Duties of Indian citizens.',
        'CO3: Interpret Directive Principles of State Policy (Part-IV) and their role in governance.',
        'CO4: Describe State Governance under Part-VI, including Legislative Assembly and Legislative Council.',
        'CO5: Explain the constitutional amendment procedure and landmark amendments (42nd, 44th, 74th, 76th, 86th, 91st).'
      ],
      units: [
        {
          number: 1,
          title: 'Constitution & Preamble',
          hours: 8,
          outcome: 'CO1',
          topics: [
            'Meaning and philosophy of the Constitution of India',
            'Making of the Constitution and salient features',
            'Preamble: Sovereign, Socialist, Secular, Democratic, Republic, Justice, Liberty, Equality, Fraternity'
          ],
          keywords: ['preamble', 'sovereign', 'secular', 'salient features']
        },
        {
          number: 2,
          title: 'Fundamental Rights (Part-III) & Fundamental Duties',
          hours: 8,
          outcome: 'CO2',
          topics: [
            'Fundamental Rights under Part-III (Articles 12–35) and Constitutional Remedies',
            'Fundamental Duties (Article 51A) and citizen responsibilities'
          ],
          keywords: ['fundamental rights', 'fundamental duties', 'part-iii', 'part iii', 'article 51a']
        },
        {
          number: 3,
          title: 'Directive Principles of State Policy (Part-IV)',
          hours: 8,
          outcome: 'CO3',
          topics: [
            'Classification and principles of DPSP under Part-IV',
            'Relationship between Fundamental Rights and DPSP'
          ],
          keywords: ['dpsp', 'directive principles', 'part-iv', 'part iv']
        },
        {
          number: 4,
          title: 'Governance under Part-VI (State Legislature)',
          hours: 9,
          outcome: 'CO4',
          topics: [
            'State Executive and State Legislature structure under Part-VI',
            'Composition, powers, and functions of Legislative Assembly (Vidhan Sabha) and Legislative Council (Vidhan Parishad)'
          ],
          keywords: ['part-vi', 'part vi', 'state legislature', 'legislative assembly', 'legislative council', 'vidhan sabha']
        },
        {
          number: 5,
          title: 'Amendments of the Constitution',
          hours: 9,
          outcome: 'CO5',
          topics: [
            'Constitutional Amendment Procedure (Article 368)',
            'Major Constitutional Amendments: 42nd, 44th, 74th, 76th, 86th, and 91st Amendments'
          ],
          keywords: ['amendment', 'article 368', '42nd', '44th', '74th', '76th', '86th', '91st']
        }
      ],
      books: [
        'D. D. Basu — Introduction to the Constitution of India',
        'M. Laxmikanth — Indian Polity',
        'Subhash C. Kashyap — Our Constitution'
      ]
    },

    // 7. Basics of Electrical & Electronics Engineering
    {
      code: '100111',
      shortName: 'BEEE',
      title: 'Basics of Electrical & Electronics Engineering',
      group: 'Group-A',
      type: 'Theory',
      ltp: '3-0-0-3',
      credits: 3,
      aliases: [
        '100111', 'basics of electrical', 'electrical and electronics', 'beee', 'bee', 'basic electrical'
      ],
      courseOutcomes: [
        'CO1: Analyze DC circuits using Ohm\'s Law, KCL/KVL, Mesh/Nodal analysis, and Star-Delta transformations.',
        'CO2: Solve single-phase and three-phase AC circuits using phasors, impedance, and power triangle.',
        'CO3: Explain operating principles of transformers, DC machines, and induction motors.',
        'CO4: Analyze semiconductor diodes, rectifiers, Zener regulators, and BJT CE amplifiers.',
        'CO5: Apply digital logic gates, voltage regulator ICs, measuring instruments (CRO/Multimeter), and electrical safety.'
      ],
      units: [
        {
          number: 1,
          title: 'Basic Electrical Circuits',
          hours: 8,
          outcome: 'CO1',
          topics: [
            'Circuit elements (R, L, C), unilateral/bilateral, linear/nonlinear elements',
            'Ohm\'s Law, KCL, KVL, Series & Parallel circuits, Source transformation',
            'Mesh and Nodal analysis, Voltage & Current divider rules, Star-Delta transformation'
          ],
          keywords: ['kcl', 'kvl', 'ohm', 'mesh analysis', 'nodal analysis', 'star-delta', 'star delta', 'source transformation', 'voltage divider']
        },
        {
          number: 2,
          title: 'AC Circuits',
          hours: 8,
          outcome: 'CO2',
          topics: [
            'AC waveforms, Peak, Average, and RMS values, Peak factor and Form factor',
            'Phasor representation, Impedance, Admittance, Power Factor, and Power Triangle',
            'Three-Phase balanced and unbalanced systems'
          ],
          keywords: ['ac circuit', 'rms', 'peak factor', 'form factor', 'phasor', 'impedance', 'admittance', 'power factor', 'power triangle', 'three phase', '3 phase']
        },
        {
          number: 3,
          title: 'Basic Electrical Machines',
          hours: 8,
          outcome: 'CO3',
          topics: [
            'Electromagnetism, Self and Mutual inductance',
            'DC machines (generator & motor basics)',
            'Single-phase Transformer: EMF equation, voltage/turns ratio, voltage regulation',
            '1-phase & 3-phase Induction motors and FHP (Fractional Horsepower) motors'
          ],
          keywords: ['electrical machine', 'dc machine', 'transformer', 'emf equation', 'induction motor', 'fhp motor', 'mutual inductance']
        },
        {
          number: 4,
          title: 'Semiconductor Devices',
          hours: 8,
          outcome: 'CO4',
          topics: [
            'Intrinsic & Extrinsic semiconductors, P-N junction forward & reverse bias, breakdown',
            'Half-wave and Full-wave rectifiers with filters',
            'Zener diode as a voltage regulator',
            'PNP & NPN BJT, Common Emitter (CE) amplifier and BJT as a switch'
          ],
          keywords: ['rectifier', 'half-wave', 'full-wave', 'zener', 'bjt', 'ce amplifier', 'pnp', 'npn', 'p-n junction']
        },
        {
          number: 5,
          title: 'Digital/Analog Electronics, Measurement & Safety',
          hours: 10,
          outcome: 'CO5',
          topics: [
            'Binary/Octal/Hex systems, Logic gates, Universal gates (NAND/NOR), Boolean algebra',
            'LEDs, 7-segment display, Voltage regulator ICs (IC 7805 & IC 7912)',
            'Multimeter, CRO (Cathode Ray Oscilloscope), Sensors & Transducers',
            'Power system (generation, transmission, distribution), Fuse, MCB, MCCB, and Earthing'
          ],
          keywords: ['logic gate', 'universal gate', 'boolean', '7-segment', '7805', '7912', 'multimeter', 'cro', 'transducer', 'mcb', 'mccb', 'earthing', 'fuse']
        }
      ],
      books: [
        'D. P. Kothari & I. J. Nagrath — Basic Electrical Engineering',
        'R. L. Boylestad & L. Nashelsky — Electronic Devices and Circuit Theory',
        'M. Morris Mano — Digital Design',
        'P. S. Bimbhra — Electrical Machinery',
        'A. K. Sawhney — Electrical and Electronic Measurements and Instrumentation',
        'Massimo Mitolo — Electrical Safety of Low-Voltage Systems',
        'C. K. Alexander & M. N. O. Sadiku — Fundamentals of Electric Circuits'
      ]
    },

    // 8. Engineering Physics Lab
    {
      code: '100104P',
      shortName: 'Physics Lab',
      title: 'Engineering Physics Lab',
      group: 'Group-A',
      type: 'Lab',
      ltp: '0-0-2-1',
      credits: 1,
      aliases: [
        '100104p', 'physics lab', 'engineering physics lab', 'phy lab'
      ],
      courseOutcomes: [
        'Perform optical, electromagnetic, quantum, semiconductor, and nanomaterial experiments and analyze measurement accuracy.'
      ],
      experiments: [
        { expCode: 'LE-1', title: 'Diffraction Grating', detail: 'Determine wavelength of light using plane transmission diffraction grating.' },
        { expCode: 'LE-2', title: 'Newton\'s Ring', detail: 'Determine wavelength of sodium light / radius of curvature using Newton\'s Rings.' },
        { expCode: 'LE-3', title: 'Resolving Power of Telescope', detail: 'Verify Rayleigh criterion and measure resolving power of a telescope.' },
        { expCode: 'LE-4', title: 'Polarimeter', detail: 'Determine specific rotation of cane sugar solution using a Laurent\'s half-shade polarimeter.' },
        { expCode: 'LE-5', title: 'Numerical Aperture of Optical Fiber (Virtual Lab)', detail: 'Measure acceptance angle and Numerical Aperture (NA) of an optical fiber.' },
        { expCode: 'LE-6', title: 'Dielectric Constant', detail: 'Determine the dielectric constant of a given solid/liquid dielectric material.' },
        { expCode: 'LE-7', title: 'Planck\'s Constant', detail: 'Determine Planck\'s constant (h) using LEDs / photoelectric effect.' },
        { expCode: 'LE-8', title: 'Stern-Gerlach Experiment (Virtual Lab)', detail: 'Study space quantization of atomic magnetic moments.' },
        { expCode: 'LE-9', title: 'P-N Junction Diode', detail: 'Study forward and reverse V-I characteristics of a p-n junction diode.' },
        { expCode: 'LE-10', title: 'Hall Effect', detail: 'Determine Hall coefficient, carrier concentration, and type of semiconductor.' },
        { expCode: 'LE-11', title: 'Energy Band Gap / Four-Probe Method', detail: 'Determine energy band gap of a semiconductor using the four-probe method.' },
        { expCode: 'LE-12', title: 'Nanoparticle Size & Light Absorption', detail: 'Study optical absorption and size-dependent properties of nanoparticles.' }
      ],
      books: [
        'C. L. Arora — Practical Physics',
        'S. L. Gupta & V. Kumar — Practical Physics'
      ]
    },

    // 9. BEEE Lab
    {
      code: '100111P',
      shortName: 'BEEE Lab',
      title: 'Basics of Electrical & Electronics Engineering Lab',
      group: 'Group-A',
      type: 'Lab',
      ltp: '0-0-2-1',
      credits: 1,
      aliases: [
        '100111p', 'beee lab', 'bee lab', 'electrical lab', 'electronics lab'
      ],
      courseOutcomes: [
        'Verify electrical network laws, machines, semiconductor circuits, digital logic gates, CRO measurements, and safety wiring.'
      ],
      experiments: [
        { expCode: 'LE-1', title: 'Active/Passive Elements & Ohm\'s Law', detail: 'Identify active/passive components and verify Ohm\'s Law.' },
        { expCode: 'LE-2', title: 'KVL & KCL Verification', detail: 'Verify Kirchhoff\'s Voltage Law and Kirchhoff\'s Current Law in DC circuits.' },
        { expCode: 'LE-3', title: 'Power Factor Improvement', detail: 'Improve power factor of an inductive load using a capacitor bank.' },
        { expCode: 'LE-4', title: 'Single-Phase Transformer', detail: 'Determine voltage ratio and turns ratio of a single-phase transformer.' },
        { expCode: 'LE-5', title: 'DC & Induction Machine Cut-Section', detail: 'Study constructional parts of DC machines and induction motors.' },
        { expCode: 'LE-6', title: 'P-N Junction Diode V-I', detail: 'Plot forward and reverse V-I characteristics of a p-n junction diode.' },
        { expCode: 'LE-7', title: 'Half-Wave & Full-Wave Rectifiers', detail: 'Construct and observe output waveforms of half-wave and full-wave rectifiers.' },
        { expCode: 'LE-8', title: 'Zener Diode Voltage Regulator', detail: 'Study line and load regulation using a Zener diode.' },
        { expCode: 'LE-9', title: 'CE BJT Characteristics', detail: 'Plot input and output characteristics of a Common-Emitter BJT.' },
        { expCode: 'LE-10', title: 'Universal Gates (NAND/NOR)', detail: 'Realize basic logic gates using universal NAND and NOR gates.' },
        { expCode: 'LE-11', title: 'CRO Signal Measurement', detail: 'Measure amplitude, frequency, and phase of AC signals using a CRO.' },
        { expCode: 'LE-12', title: 'Cables, Wires & Fuses', detail: 'Identify different electrical cables, wire gauges, and fuse ratings.' },
        { expCode: 'LE-13', title: 'Fuse, MCB & MCCB', detail: 'Study construction and protective operation of Fuse, MCB, and MCCB.' },
        { expCode: 'LE-14', title: 'Earthing & Electrical Safety', detail: 'Study pipe/plate earthing methods and electrical safety precautions.' },
        { expCode: 'LE-15', title: 'Domestic Wiring', detail: 'Assemble domestic wiring for a lamp, ceiling fan, and fan regulator.' },
        { expCode: 'LE-16', title: 'Megger & Earth Resistance', detail: 'Measure insulation resistance using a Megger and measure earth resistance.' }
      ],
      books: [
        'D. P. Kothari & I. J. Nagrath — Basic Electrical Engineering',
        'A. K. Sawhney — Electrical and Electronic Measurements'
      ]
    },

    // 10. Programming for Problem Solving Lab
    {
      code: '100112P',
      shortName: 'PPS Lab (C & C++)',
      title: 'Programming for Problem Solving Lab',
      group: 'Group-A',
      type: 'Lab',
      ltp: '0-0-2-1',
      credits: 1,
      aliases: [
        '100112p', 'pps lab', 'programming lab', 'programming for problem solving', 'c lab', 'c++ lab', 'pps'
      ],
      courseOutcomes: [
        'CO1: Design flowcharts and write basic C programs with variables, operators, and type casting.',
        'CO2: Apply branching, loops, arrays, and functions in structured C programs.',
        'CO3: Use pointers, dynamic memory, structures/unions, and file handling in C.',
        'CO4: Implement C++ classes, objects, encapsulation, constructors, destructors, static members, and friend functions.',
        'CO5: Apply inheritance, polymorphism, operator overloading, exception handling, and templates in C++.'
      ],
      experiments: [
        { expCode: 'LE-1', title: 'Area, Flowchart & Type-Casting', detail: 'Draw flowchart and compute geometric areas with implicit/explicit type casting in C.' },
        { expCode: 'LE-2', title: 'Student Grading (if-else / switch)', detail: 'Implement student grade calculation using nested if-else and switch-case.' },
        { expCode: 'LE-3', title: 'Primes & Fibonacci Loops', detail: 'Generate prime numbers and Fibonacci series using for/while/do-while loops.' },
        { expCode: 'LE-4', title: '1-D Array: Linear Search & Average', detail: 'Perform linear search and compute average/min/max on a 1-D array.' },
        { expCode: 'LE-5', title: '2-D Matrix Multiplication & Transpose', detail: 'Compute matrix multiplication and transpose using 2-D arrays.' },
        { expCode: 'LE-6', title: 'Pointer Strings: Reverse & Vowels', detail: 'Reverse a string and count vowels/consonants using pointers.' },
        { expCode: 'LE-7', title: 'Recursion vs Iteration (Factorial & GCD)', detail: 'Compare recursive and iterative implementations of Factorial and GCD.' },
        { expCode: 'LE-8', title: 'Call by Value vs Call by Reference', detail: 'Demonstrate swapping of two numbers using call by value and call by reference.' },
        { expCode: 'LE-9', title: 'Employee Payroll (Structs & Unions)', detail: 'Build an employee payroll record system comparing C structs and unions.' },
        { expCode: 'LE-10', title: 'File Handling (Student Records)', detail: 'Create, read, append, and search student records in files using C file IO.' },
        { expCode: 'LE-11', title: 'C++ Bank Account Class (Encapsulation)', detail: 'Design a BankAccount class with deposit, withdraw, and balance encapsulation.' },
        { expCode: 'LE-12', title: 'String Class (Constructors & Destructor)', detail: 'Implement default, parameterized, and copy constructors plus destructor in C++.' },
        { expCode: 'LE-13', title: 'Static Members & Friend Functions', detail: 'Demonstrate static data members, static member functions, and friend functions.' },
        { expCode: 'LE-14', title: 'All 5 C++ Inheritances', detail: 'Implement Single, Multilevel, Multiple, Hierarchical, and Hybrid inheritance in C++.' },
        { expCode: 'LE-15', title: 'Polymorphism & Abstract Shape', detail: 'Implement abstract base class Shape, virtual functions, function & operator overloading.' },
        { expCode: 'LE-16', title: 'Exception Handling (try / catch / throw)', detail: 'Handle divide-by-zero and custom runtime exceptions using try/catch/throw.' },
        { expCode: 'LE-17', title: 'Function & Class Templates', detail: 'Implement generic algorithms and containers using C++ function and class templates.' }
      ],
      books: [
        'E. Balagurusamy — Programming in ANSI C & Object-Oriented Programming with C++',
        'Yashavant Kanetkar — Let Us C',
        'Herbert Schildt — C++: The Complete Reference'
      ]
    }
  ];

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function norm(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s\-\.\+\*]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function isTimetableOnlyQuery(q) {
    const qNorm = norm(q);
    if (/\b(syllabus|unit|module|credit|credits|book|books|reference|experiment|le[\-\s]?\d+|course outcome|co[1-5]|10010\d|10011\dp?)\b/i.test(qNorm)) {
      return false;
    }
    return /\b(timetable|time table|schedule|next class|today|tomorrow|yesterday|aaj|kal|monday|tuesday|wednesday|thursday|friday|saturday|sunday|kab hai|room|period|slot|weekly|free slot|lunch|break)\b/i.test(qNorm);
  }

  function isConceptualOrStudyRequest(q) {
    const qNorm = norm(q);
    return /\b(explain|samjhao|samjha|kya hota|what is|define|difference between|compare|vs\b|derive|derivation|solve|numerical|program|code for|write a c|write c\+\+|important question|viva|pyq|notes on|short note|study plan|revision|mcq|quiz|example of|how does|kaise kaam)\b/i.test(qNorm);
  }

  function findCourseInQuery(q) {
    const qNorm = norm(q);

    // 1. Exact course code check (prefer lab code with trailing 'p' first)
    const codeMatch = qNorm.match(/\b(100104p|100111p|100112p|100105-b|100102|100104|100105|100108|100109|100110|100111)\b/i);
    if (codeMatch) {
      const code = codeMatch[1].toUpperCase();
      if (code === '100105' && /\b(group[\s\-]?b|revised|bhashini|dpdp|rtf|prompt|indiaai|agristack)\b/i.test(qNorm)) {
        return COURSES.find(course => course.code === '100105-B');
      }
      return COURSES.find(course => course.code.toUpperCase() === code) || null;
    }

    // 2. Group-B AI keywords check
    if (/\b(group[\s\-]?b|revised)\b/i.test(qNorm) && /\b(ai|artificial intelligence|100105)\b/i.test(qNorm)) {
      return COURSES.find(course => course.code === '100105-B');
    }

    // 3. Explicit lab preference before theory
    const wantsLab = /\b(lab|practical|experiment|experiments|le[\-\s]?\d+)\b/i.test(qNorm);
    if (wantsLab) {
      if (/\b(pps|programming|c\+\+|problem solving|c lab)\b/i.test(qNorm)) return COURSES.find(course => course.code === '100112P');
      if (/\b(beee|bee|electrical|electronics)\b/i.test(qNorm)) return COURSES.find(course => course.code === '100111P');
      if (/\b(physics|phy)\b/i.test(qNorm)) return COURSES.find(course => course.code === '100104P');
    }

    // 4. Alias matching (longest alias first for specificity)
    let bestCourse = null;
    let bestLen = 0;
    for (const course of COURSES) {
      for (const alias of course.aliases) {
        const rx = new RegExp(`(?:^|\\s)${alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:$|\\s)`, 'i');
        if (rx.test(qNorm) && alias.length > bestLen) {
          bestCourse = course;
          bestLen = alias.length;
        }
      }
    }
    return bestCourse;
  }

  function findTopicMatch(q) {
    const qNorm = norm(q);
    let best = null;
    let bestScore = 0;

    for (const course of COURSES) {
      if (course.units) {
        for (const unit of course.units) {
          let score = 0;
          for (const kw of (unit.keywords || [])) {
            if (qNorm.includes(kw.toLowerCase())) {
              score += kw.length >= 6 ? 4 : 2;
            }
          }
          if (score > bestScore) {
            bestScore = score;
            best = { course, unit, experiment: null };
          }
        }
      }
      if (course.experiments) {
        for (const exp of course.experiments) {
          const hay = norm(`${exp.expCode} ${exp.title} ${exp.detail}`);
          const words = qNorm.split(' ').filter(word => word.length >= 4);
          let score = 0;
          if (qNorm.includes(exp.expCode.toLowerCase())) score += 10;
          for (const word of words) {
            if (hay.includes(word)) score += 2;
          }
          if (score > bestScore && score >= 4) {
            bestScore = score;
            best = { course, unit: null, experiment: exp };
          }
        }
      }
    }
    return bestScore >= 3 ? best : null;
  }

  function renderOverviewCard() {
    const rows = COURSES.filter(course => course.group === 'Group-A').map(course => `
      <div class="la-class-card" style="padding:8px 10px;">
        <div class="la-class-top">
          <span class="la-time">${esc(course.code)}</span>
          <span class="la-badge ${course.type === 'Lab' ? 'lab' : 'lecture'}">${esc(course.credits)} Cr · ${esc(course.type)}</span>
        </div>
        <div class="la-sub">${esc(course.title)}</div>
        <div class="la-meta">L-T-P-C: ${esc(course.ltp)}</div>
      </div>
    `).join('');

    return {
      intent: 'syllabus_overview',
      text: `Here is the complete **B. Tech 1st Semester (Group-A, Batch 2026–2030)** syllabus — **10 courses, 20 Credits** (plus Group-B Revised 100105 AI):`,
      html: `
        <div class="la-cards">${rows}</div>
        <div class="la-meta" style="margin-top:6px;">
          💡 Ask any subject or unit directly — e.g., <em>"100105 Unit 2"</em>, <em>"Physics Unit 4"</em>, <em>"PPS Lab experiments"</em>, or <em>"Maths books"</em>.
        </div>
      `
    };
  }

  function renderCourseCard(course, requestedUnitNum, wantsBooks, wantsCOs, requestedExpId) {
    // Specific Unit
    if (requestedUnitNum && course.units) {
      const unit = course.units.find(item => item.number === requestedUnitNum);
      if (unit) {
        const list = unit.topics.map(topic => `<li style="margin:3px 0;">${esc(topic)}</li>`).join('');
        return {
          intent: 'syllabus_unit',
          text: `**${course.code} — ${course.title}** (${course.group}, ${course.credits} Cr):`,
          html: `
            <div class="la-cards">
              <div class="la-class-card">
                <div class="la-class-top">
                  <span class="la-time">Unit ${unit.number} · ${unit.hours} hrs</span>
                  <span class="la-badge lecture">${esc(unit.outcome)}</span>
                </div>
                <div class="la-sub">${esc(unit.title)}</div>
                <ul style="margin:6px 0 0 16px;padding:0;font-size:12.5px;line-height:1.45;">${list}</ul>
              </div>
            </div>
          `
        };
      }
    }

    // Specific Lab Experiment
    if (requestedExpId && course.experiments) {
      const exp = course.experiments.find(item => item.expCode.toLowerCase() === requestedExpId.toLowerCase());
      if (exp) {
        return {
          intent: 'syllabus_experiment',
          text: `**${course.code} — ${course.title} (${exp.expCode})**:`,
          html: `
            <div class="la-cards">
              <div class="la-class-card">
                <div class="la-class-top">
                  <span class="la-time">${esc(exp.expCode)}</span>
                  <span class="la-badge lab">Lab Experiment</span>
                </div>
                <div class="la-sub">${esc(exp.title)}</div>
                <div class="la-meta">${esc(exp.detail)}</div>
              </div>
            </div>
          `
        };
      }
    }

    // Reference Books
    if (wantsBooks && course.books && course.books.length) {
      const list = course.books.map(book => `<li style="margin:3px 0;">${esc(book)}</li>`).join('');
      return {
        intent: 'syllabus_books',
        text: `Recommended books for **${course.code} — ${course.title}**:`,
        html: `
          <div class="la-cards">
            <div class="la-class-card">
              <div class="la-class-top">
                <span class="la-time">${esc(course.code)}</span>
                <span class="la-badge lecture">Text & Reference Books</span>
              </div>
              <ol style="margin:6px 0 0 18px;padding:0;font-size:12.5px;line-height:1.45;">${list}</ol>
            </div>
          </div>
        `
      };
    }

    // Course Outcomes
    if (wantsCOs && course.courseOutcomes && course.courseOutcomes.length) {
      const list = course.courseOutcomes.map(item => `<li style="margin:3px 0;">${esc(item)}</li>`).join('');
      return {
        intent: 'syllabus_co',
        text: `Course Outcomes for **${course.code} — ${course.title}**:`,
        html: `
          <div class="la-cards">
            <div class="la-class-card">
              <div class="la-class-top">
                <span class="la-time">${esc(course.code)}</span>
                <span class="la-badge lecture">Course Outcomes</span>
              </div>
              <ul style="margin:6px 0 0 16px;padding:0;font-size:12.5px;line-height:1.45;">${list}</ul>
            </div>
          </div>
        `
      };
    }

    // Lab Course Full Experiments List
    if (course.experiments && course.experiments.length) {
      const items = course.experiments.map(exp => `
        <div class="la-class-card" style="padding:7px 10px;">
          <div class="la-class-top">
            <span class="la-time">${esc(exp.expCode)}</span>
            <span class="la-badge lab">${esc(course.code)}</span>
          </div>
          <div class="la-sub">${esc(exp.title)}</div>
          <div class="la-meta">${esc(exp.detail)}</div>
        </div>
      `).join('');
      return {
        intent: 'syllabus_lab',
        text: `**${course.code} — ${course.title}** (${course.credits} Cr · ${course.experiments.length} Lab Experiments):`,
        html: `<div class="la-cards">${items}</div>`
      };
    }

    // Theory Course Full 5-Unit Overview
    const unitCards = (course.units || []).map(unit => `
      <div class="la-class-card" style="padding:8px 10px;">
        <div class="la-class-top">
          <span class="la-time">Unit ${unit.number} · ${unit.hours} hrs</span>
          <span class="la-badge lecture">${esc(unit.outcome)}</span>
        </div>
        <div class="la-sub">${esc(unit.title)}</div>
        <div class="la-meta">${esc(unit.topics.join(' · '))}</div>
      </div>
    `).join('');

    const extraHint = course.code === '100105'
      ? `<div class="la-meta" style="margin-top:6px;">ℹ️ Showing <strong>Group-A (2026–2030)</strong>. Ask <em>"Group-B AI syllabus"</em> for the Revised Group-B 100105 version.</div>`
      : '';

    return {
      intent: 'syllabus_course',
      text: `**${course.code} — ${course.title}** (${course.group}, L-T-P-C: ${course.ltp}, ${course.credits} Cr):`,
      html: `<div class="la-cards">${unitCards}</div>${extraHint}`
    };
  }

  function answerSyllabusQuery(query) {
    const clean = String(query || '').trim();
    if (!clean || isTimetableOnlyQuery(clean)) return null;

    const qNorm = norm(clean);
    const wantsOverview = /\b(sem[\s\-]?1|1st sem|first sem|group[\s\-]?a|all subjects|all syllabus|kitne subject|total credit|credits|branches)\b/i.test(qNorm)
      && !findCourseInQuery(clean);

    if (wantsOverview && /\b(syllabus|subject|subjects|course|courses|credit|credits|group[\s\-]?a|sem[\s\-]?1|1st sem|first sem)\b/i.test(qNorm)) {
      if (/\b(branch|branches)\b/i.test(qNorm)) {
        const list = META.branches.map(branch => `<li style="margin:2px 0;">${esc(branch)}</li>`).join('');
        return {
          intent: 'syllabus_branches',
          text: `**Group-A (1st Semester, 2026–2030)** covers **${META.branches.length} B. Tech branches**:`,
          html: `<div class="la-cards"><div class="la-class-card"><ol style="margin:4px 0 0 18px;padding:0;font-size:12.5px;line-height:1.45;">${list}</ol></div></div>`
        };
      }
      return renderOverviewCard();
    }

    const course = findCourseInQuery(clean);
    const unitMatch = qNorm.match(/\b(?:unit|module|ch|chapter)[\s\-\.]*([1-5])\b/i);
    const requestedUnitNum = unitMatch ? parseInt(unitMatch[1], 10) : null;
    const expMatch = qNorm.match(/\b(le[\-\s]?\d{1,2})\b/i);
    const requestedExpId = expMatch ? expMatch[1].toUpperCase().replace(/\s+/, '-').replace(/^LE(\d)/, 'LE-$1') : null;
    const wantsBooks = /\b(book|books|reference|textbook|author|authors)\b/i.test(qNorm);
    const wantsCOs = /\b(course outcome|course outcomes|\bcos?\b|co[1-5])\b/i.test(qNorm);
    const explicitSyllabusWord = /\b(syllabus|unit|module|credit|book|books|reference|experiment|experiments|course outcome|co[1-5]|topics|list|le[\-\s]?\d+|10010\d|10011\dp?)\b/i.test(qNorm);

    let matchedCourse = course;
    let matchedUnit = null;
    let matchedExp = null;

    if (matchedCourse) {
      if (requestedUnitNum && matchedCourse.units) {
        matchedUnit = matchedCourse.units.find(unit => unit.number === requestedUnitNum) || null;
      }
    } else {
      const topicHit = findTopicMatch(clean);
      if (topicHit) {
        matchedCourse = topicHit.course;
        matchedUnit = topicHit.unit;
        matchedExp = topicHit.experiment;
      }
    }

    if (!matchedCourse) return null;

    const localReply = matchedExp
      ? renderCourseCard(matchedCourse, null, false, false, matchedExp.expCode)
      : renderCourseCard(
          matchedCourse,
          matchedUnit ? matchedUnit.number : requestedUnitNum,
          wantsBooks,
          wantsCOs,
          requestedExpId
        );

    if (isConceptualOrStudyRequest(clean)) {
      return {
        intent: 'syllabus_conceptual',
        course: matchedCourse,
        unit: matchedUnit,
        localFallbackReply: localReply
      };
    }

    if (explicitSyllabusWord || matchedUnit || matchedExp || wantsBooks || wantsCOs || requestedExpId) {
      return localReply;
    }

    return null;
  }

  function formatCourseForPrompt(course, focusUnit) {
    const lines = [
      `Course: ${course.code} — ${course.title} (${course.group}, L-T-P-C: ${course.ltp}, ${course.credits} Credits)`
    ];
    if (course.courseOutcomes && course.courseOutcomes.length) {
      lines.push('Course Outcomes: ' + course.courseOutcomes.join(' | '));
    }
    if (focusUnit) {
      lines.push(`Focused Unit ${focusUnit.number} (${focusUnit.hours}h, ${focusUnit.outcome}): ${focusUnit.title} — Topics: ${focusUnit.topics.join('; ')}`);
    } else if (course.units) {
      course.units.forEach(unit => {
        lines.push(`Unit ${unit.number} (${unit.hours}h, ${unit.outcome}) ${unit.title}: ${unit.topics.join('; ')}`);
      });
    }
    if (course.experiments) {
      lines.push('Lab Experiments: ' + course.experiments.map(exp => `${exp.expCode} ${exp.title} (${exp.detail})`).join(' | '));
    }
    if (course.books && course.books.length) {
      lines.push('Prescribed Books: ' + course.books.join('; '));
    }
    return lines.join('\n');
  }

  function getContextForGemini(query) {
    const clean = String(query || '').trim();
    const course = findCourseInQuery(clean);
    if (course) {
      const unitMatch = norm(clean).match(/\b(?:unit|module)[\s\-\.]*([1-5])\b/i);
      const focusUnit = unitMatch && course.units
        ? course.units.find(unit => unit.number === parseInt(unitMatch[1], 10))
        : null;
      return `Official LNJPIT B. Tech 1st Semester Syllabus Grounding:\n${formatCourseForPrompt(course, focusUnit)}`;
    }
    const topicHit = findTopicMatch(clean);
    if (topicHit) {
      return `Official LNJPIT B. Tech 1st Semester Syllabus Grounding:\n${formatCourseForPrompt(topicHit.course, topicHit.unit)}`;
    }
    const indexLines = COURSES.filter(courseItem => courseItem.group === 'Group-A').map(courseItem =>
      `- ${courseItem.code}: ${courseItem.title} (${courseItem.credits} Cr, ${courseItem.type})`
    );
    return `Official LNJPIT B. Tech 1st Semester Group-A (2026–2030, 20 Credits) Curriculum:\n${indexLines.join('\n')}\n(Also includes Group-B Revised 100105 — Introduction to AI.)`;
  }

  global.LNJPIT_SYLLABUS_KB = {
    meta: META,
    courses: COURSES,
    answerSyllabusQuery,
    getContextForGemini
  };
})(window);
