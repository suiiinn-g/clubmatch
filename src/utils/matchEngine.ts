import type { Student, Club } from '../types';

function calculateTagOverlap(tags1: string[], tags2: string[]): number {
  if (tags1.length === 0 || tags2.length === 0) return 0;
  const set1 = new Set(tags1.map(t => t.toLowerCase()));
  const set2 = new Set(tags2.map(t => t.toLowerCase()));
  const intersection = [...set1].filter(t => set2.has(t));
  const union = new Set([...set1, ...set2]);
  return intersection.length / union.size;
}

export function calculateMatchScore(student: Student, club: Club): number {
  // 兴趣匹配 40%
  const interestScore = calculateTagOverlap(student.interests, club.tags) * 100;

  // 时间匹配 20%
  const timeLevels = ['轻度', '中度', '重度'];
  const studentTimeIdx = timeLevels.indexOf(student.timeAvailability);
  const clubTimeIdx = timeLevels.indexOf(club.timeDemand);
  const timeDiff = Math.abs(studentTimeIdx - clubTimeIdx);
  const timeScore = timeDiff === 0 ? 100 : timeDiff === 1 ? 60 : 20;

  // 技能匹配 20%
  const skillScore = calculateTagOverlap(student.skills, club.skillTags) * 100;

  // 性格匹配 10%
  let personalityScore = 70;
  if (club.personalityType === 'outgoing' && student.personality >= 4) personalityScore = 95;
  else if (club.personalityType === 'outgoing' && student.personality <= 2) personalityScore = 40;
  else if (club.personalityType === 'introverted' && student.personality <= 2) personalityScore = 95;
  else if (club.personalityType === 'introverted' && student.personality >= 4) personalityScore = 45;
  else if (club.personalityType === 'mixed') personalityScore = 75;

  // 规则加权 10%
  let ruleScore = 50;
  if (club.college && student.college === club.college) ruleScore = 90;
  else if (!club.college) ruleScore = 70;

  const total = Math.round(
    interestScore * 0.4 +
    timeScore * 0.2 +
    skillScore * 0.2 +
    personalityScore * 0.1 +
    ruleScore * 0.1
  );

  return Math.min(100, Math.max(0, total));
}

export function generateMatchReason(student: Student, club: Club): string {
  const score = calculateMatchScore(student, club);
  const interestOverlap = student.interests.filter(i =>
    club.tags.some(t => t.toLowerCase().includes(i.toLowerCase()) || i.toLowerCase().includes(t.toLowerCase()))
  );

  if (score >= 85) {
    if (interestOverlap.length > 0) {
      return `你的${interestOverlap[0]}兴趣与${club.name}高度匹配，${student.timeAvailability === club.timeDemand ? '时间投入也完全契合' : '综合评估非常适合'}`;
    }
    return `综合评估，你与${club.name}的契合度极高，强烈推荐报名`;
  } else if (score >= 65) {
    return `你的部分兴趣和技能与${club.name}相符，有较好的发展潜力`;
  } else if (score >= 45) {
    return `${club.name}与你的部分期望匹配，可以作为拓展兴趣的选择`;
  } else {
    return `${club.name}与你的当前兴趣差距较大，但加入也是拓宽视野的机会`;
  }
}

export function getRecommendedClubs(student: Student, clubs: Club[]): Array<Club & { matchScore: number; matchReason: string }> {
  return clubs
    .filter(club => club.recruitStatus === '招新中')
    .map(club => ({
      ...club,
      matchScore: calculateMatchScore(student, club),
      matchReason: generateMatchReason(student, club),
    }))
    .sort((a, b) => b.matchScore - a.matchScore);
}
