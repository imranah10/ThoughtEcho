
export interface Echo {
  id: string;
  thought: string;
  title: string;
  echo: string;
  resonance: string;
  timestamp: number;
  aiMeta: {
    confidence: number;
    processingTime: number;
  };
  isDummy?: boolean;
}

export interface EchoResponse {
  title: string;
  echo: string;
  resonance: string;
}
