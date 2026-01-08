
// Placeholder for bias analysis utility functions
export interface BiasAnalysisResult {
  biasedTerms: string[];
  suggestions: Record<string, string>;
  biasScore: number;
  categorizedBias: Record<string, string[]>;
  explanation: Record<string, string>;
}

// Expanded bias dictionaries with more terms and categories
const BIASED_TERMS = {
  gender: [
    'rockstar', 'ninja', 'chairman', 'mankind', 'manpower', 'manmade', 'man hours', 
    'guys', 'businessmen', 'foremen', 'salesman', 'salesmen', 'fireman', 'policeman',
    'workmanship', 'strong', 'assertive', 'ambitious', 'dominant'
  ],
  age: [
    'young', 'recent graduate', 'energetic', 'digital native', 'fresh', 'junior', 
    'seasoned professional', 'experienced', 'mature', 'veteran'
  ],
  racial: [
    'native speaker', 'cultural fit', 'urban', 'ghetto', 'articulate', 
    'well-spoken', 'westernized', 'mainstream', 'nontraditional'
  ],
  physical: [
    'able-bodied', 'physically fit', 'attractive', 'presentable appearance', 'stamina',
    'high energy', 'dynamic', 'active lifestyle'
  ],
  socio_economic: [
    'ivy league', 'top-tier school', 'world-class university', 'prestigious degree',
    'elite institution', 'traditional background'
  ]
};

const TERM_SUGGESTIONS = {
  // Gender-biased terms
  'rockstar': 'highly skilled professional',
  'ninja': 'expert',
  'chairman': 'chairperson',
  'mankind': 'humanity',
  'manpower': 'workforce',
  'manmade': 'artificial',
  'man hours': 'work hours',
  'guys': 'team members',
  'businessmen': 'business people',
  'foremen': 'supervisors',
  'salesman': 'salesperson',
  'salesmen': 'sales representatives',
  'fireman': 'firefighter',
  'policeman': 'police officer',
  'workmanship': 'quality of work',
  'strong': 'capable',
  'assertive': 'confident',
  'ambitious': 'goal-oriented',
  'dominant': 'influential',
  
  // Age-biased terms
  'young': 'early-career professional',
  'recent graduate': 'early career professional',
  'energetic': 'motivated',
  'digital native': 'proficient with digital tools',
  'fresh': 'innovative',
  'junior': 'entry-level',
  'seasoned professional': 'experienced professional',
  'mature': 'experienced',
  'veteran': 'long-term professional',
  
  // Racial terms
  'native speaker': 'fluent in',
  'cultural fit': 'aligned with our values',
  'urban': 'metropolitan',
  'ghetto': 'neighborhood',
  'articulate': 'effective communicator',
  'well-spoken': 'communicates clearly',
  'westernized': 'familiar with specific contexts',
  'mainstream': 'conventional',
  'nontraditional': 'diverse',

  // Physical terms
  'able-bodied': 'qualified',
  'physically fit': 'capable of performing job functions',
  'attractive': 'professional',
  'presentable appearance': 'professional appearance',
  'stamina': 'consistent performance',
  'high energy': 'enthusiastic',
  'dynamic': 'adaptable',
  'active lifestyle': 'engaged approach',

  // Socioeconomic terms
  'ivy league': 'qualified candidates',
  'top-tier school': 'educational background',
  'world-class university': 'relevant education',
  'prestigious degree': 'relevant degree',
  'elite institution': 'educational institution',
  'traditional background': 'relevant experience'
};

const BIAS_EXPLANATIONS = {
  'rockstar': 'This term often carries masculine connotations and can discourage some candidates.',
  'ninja': 'This term often carries masculine connotations in workplace contexts.',
  'chairman': 'This term uses gendered language; a neutral alternative is more inclusive.',
  'mankind': 'This term unnecessarily genders humanity as a whole.',
  'young': 'Age-specific terms may discourage older candidates from applying.',
  'recent graduate': 'This may signal age discrimination against older workers.',
  'energetic': 'Can be perceived as code for "young" and discourage older applicants.',
  'native speaker': 'This can discriminate against non-native speakers who are nonetheless fluent.',
  'cultural fit': 'This term can mask unconscious bias and homogeneous hiring practices.',
  'manpower': 'This unnecessarily genders the workforce. "Workforce" is gender-neutral.',
  'manmade': 'This term unnecessarily uses gendered language.',
  'man hours': 'This term unnecessarily genders a neutral concept of work time.',
  'guys': 'This term is masculine and excludes other genders.',
  'businessmen': 'This term assumes business people are men.',
  'digital native': 'This term implies age discrimination, favoring younger candidates.',
  'physically fit': 'Unless directly job-relevant, this may discriminate against people with disabilities.',
  'ivy league': 'This term favors candidates with specific socioeconomic privileges.',
  'top-tier school': 'This may discriminate based on socioeconomic factors rather than skills.'
};

export function analyzeBias(text: string): BiasAnalysisResult {
  const lowerText = text.toLowerCase();
  const biasedTerms: string[] = [];
  const suggestions: Record<string, string> = {};
  const categorizedBias: Record<string, string[]> = {
    gender: [],
    age: [],
    racial: [],
    physical: [],
    socio_economic: []
  };
  const explanation: Record<string, string> = {};

  // Check for biased terms across all categories
  Object.entries(BIASED_TERMS).forEach(([category, terms]) => {
    terms.forEach(term => {
      if (lowerText.includes(term.toLowerCase())) {
        biasedTerms.push(term);
        suggestions[term] = TERM_SUGGESTIONS[term] || 'neutral alternative';
        categorizedBias[category].push(term);
        explanation[term] = BIAS_EXPLANATIONS[term] || 
          `This term may show ${category} bias and could discourage some qualified candidates.`;
      }
    });
  });

  // Calculate bias score - more sophisticated algorithm
  // Weightings: gender (0.3), age (0.25), racial (0.3), physical (0.25), socio_economic (0.2)
  const weights = {
    gender: 0.3,
    age: 0.25,
    racial: 0.3,
    physical: 0.25,
    socio_economic: 0.2
  };
  
  let weightedBiasScore = 0;
  let totalWeight = 0;
  
  Object.entries(categorizedBias).forEach(([category, terms]) => {
    if (terms.length > 0) {
      // Calculate category bias score (capped at 1.0)
      const categoryBiasScore = Math.min(terms.length * 0.2, 1.0);
      weightedBiasScore += categoryBiasScore * weights[category];
      totalWeight += weights[category];
    }
  });
  
  // Normalize bias score between 0 and 1
  const biasScore = totalWeight > 0 ? weightedBiasScore / totalWeight : 0;

  return {
    biasedTerms,
    suggestions,
    biasScore,
    categorizedBias,
    explanation
  };
}

export function generateNeutralDescription(original: string, result: BiasAnalysisResult): string {
  let revisedText = original;
  
  Object.entries(result.suggestions).forEach(([biasedTerm, suggestion]) => {
    // Case-insensitive global replacement
    const regex = new RegExp(biasedTerm, 'gi');
    revisedText = revisedText.replace(regex, suggestion);
  });

  return revisedText;
}
