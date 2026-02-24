export const formatAddress = (addr: string) =>
  `${addr.slice(0, 6)}...${addr.slice(-4)}`;

export const happinessLevel = (expressions: any) =>
  expressions ? Math.round(expressions.happy * 100) : 0;
