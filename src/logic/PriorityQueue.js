export const calculateBasePriority = (patient) => {
  let score = 0;
  
  // Emergency Level (1-10) -> score bump (e.g. 10 points per level)
  score += (parseFloat(patient.emergencyLevel) || 1) * 10;
  
  // Age Factor -> Infants (< 5) and Elderly (> 65) get a bump
  const age = parseInt(patient.age, 10);
  if (age < 5) {
    score += 20; // High priority for infants
  } else if (age > 65) {
    score += 15; // High priority for elderly
  }
  
  // Symptoms Severity mapping
  const severeSymptoms = ['chest pain', 'bleeding', 'breathlessness', 'unconscious', 'severe trauma'];
  const moderateSymptoms = ['fever', 'vomiting', 'fracture', 'severe pain'];
  
  const symptomLower = (patient.symptoms || '').toLowerCase();
  
  // Check if any severe symptoms are mentioned
  const hasSevere = severeSymptoms.some(s => symptomLower.includes(s));
  const hasModerate = moderateSymptoms.some(s => symptomLower.includes(s));
  
  if (hasSevere) {
    score += 50;
  } else if (hasModerate) {
    score += 25;
  } else if (symptomLower.trim() !== '') {
    score += 5; // mild symptoms
  }
  
  return score;
};

export const getDynamicPriority = (patient) => {
  const baseScore = patient.baseScore !== undefined ? patient.baseScore : calculateBasePriority(patient);
  
  // Calculate wait time in minutes
  const waitTimeMs = Date.now() - patient.checkInTime;
  const waitTimeMinutes = Math.floor(waitTimeMs / 60000);
  
  // To prevent starvation, long wait times gradually increase priority
  // For every 5 minutes waiting, add 2 point, max 40 points
  const waitScore = Math.min(Math.floor(waitTimeMinutes / 5) * 2, 40);
  
  return baseScore + waitScore;
};

export const sortQueue = (queue) => {
  return [...queue].sort((a, b) => getDynamicPriority(b) - getDynamicPriority(a));
};
