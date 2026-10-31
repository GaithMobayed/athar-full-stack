export interface QrCode {
  id: string;
  slug: string;
  label: string;
  destinationUrl: string;
  createdAt: string;
}

export interface QrCodeCreateInput {
  label: string;
  destinationUrl: string;
}

export interface QrCodeUpdateInput {
  label?: string;
  destinationUrl?: string;
}
