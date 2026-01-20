import React from 'react';

export type CardType = 'testimonial' | 'brand';

export interface GridItem {
  id: string;
  type: CardType;
  // Testimonial props
  imageUrl?: string;
  quote?: string;
  author?: string;
  role?: string;
  // Brand props
  brandName?: string;
  brandSubtitle?: string;
  brandLogoComponent?: React.ReactNode;
}