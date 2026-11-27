export interface PublicCredential {
  name: string;
  issuer: string;
  year: string | null;
  url: string | null;
  expires: string | null;
}

export const publicIdentity = {
  employer: 'Wells Fargo',
  school: 'North Carolina Agricultural and Technical State University',
  schoolLocation: 'Greensboro, North Carolina',
  credentials: [
    {
      name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
      issuer: 'Microsoft',
      year: null,
      url: null,
      expires: null,
    },
  ] satisfies PublicCredential[],
};
