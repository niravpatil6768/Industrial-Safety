import { IncidentSeverity } from "../types/IncidentSeverity";

export function calculateSeverity(desc: string): IncidentSeverity {
    const text = desc.toLowerCase();

    if(text.includes("fatal") || text.includes("explosion") || text.includes("toxic"))
        return IncidentSeverity.CRITICAL;

    if (text.includes('fire') || text.includes('electric shock') || text.includes('bleeding'))
        return IncidentSeverity.HIGH;
    
      if (text.includes('slip') || text.includes('minor'))
        return IncidentSeverity.MEDIUM;
    
      return IncidentSeverity.LOW;
}