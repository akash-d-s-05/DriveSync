import { Lead, LeadStatus, LeadSource } from './types';

export const calculateLeadScore = (lead: Lead): number => {
  let score = 0;
  
  // Weights
  // Source weight
  if (lead.source === LeadSource.WEBSITE) score += 25;
  if (lead.source === LeadSource.GOOGLE) score += 20;
  if (lead.source === LeadSource.OFFLINE) score += 30;
  
  // Status weight
  if (lead.status === LeadStatus.QUALIFIED) score += 40;
  if (lead.status === LeadStatus.CONTACTED) score += 10;
  
  // Recency
  const hoursSinceCreated = (Date.now() - lead.createdAt) / 3600000;
  if (hoursSinceCreated < 24) score += 20;
  else if (hoursSinceCreated < 72) score += 10;
  
  // Activity
  score += lead.notes.length * 5;
  
  return Math.min(score, 100);
};

export const getNextAction = (lead: Lead): string => {
  if (lead.status === LeadStatus.NEW) return "Call now - high interest from " + lead.source;
  if (lead.status === LeadStatus.CONTACTED && lead.notes.length === 0) return "Schedule a test drive for " + lead.carModelInterest;
  if (lead.status === LeadStatus.QUALIFIED) return "Send final quote for approval";
  if (lead.status === LeadStatus.NEGOTIATION) return "Follow up on financing options";
  return "Review lead history for potential re-engagement";
};
