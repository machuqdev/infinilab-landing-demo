/**
 * Centralized image assets.
 */

export const STOCK_PHOTOS = {
  // People & teams
  teamCollaboration: "1522071820081-009f0129c71c",
  officeMeeting: "1600880292203-757bb62b4baf",
  founderAtDesk: "1521737604893-d14cc237f11d",
  serverRoomWoman: "1573164713988-8665fc963095",
  developerCloseUp: "1550439062-609e1531270e",
  teamAroundLaptop: "1522202176988-66273c2fd55f",

  // Industry / hero banners
  paymentHandoff: "1556742049-0cfed4f6a45d",
  codeOnScreen: "1677442136019-21780ecad995",
  dataCenterBlue: "1620712943543-bcc4688e7485",
} as const;

export type StockPhotoKey = keyof typeof STOCK_PHOTOS;

export function unsplashUrl(photoId: string, _width?: number): string {
  return `/images/photos/${photoId}.jpg`;
}

// Local/remote brand assets using the new logos in /logo/
export const BRAND_ASSETS = {
  logoMark: "/logo/logo full-02.png",
  logoFull: "/logo/logo full-02.png",
  logoIcon: "/logo/logo icon-03.png",
} as const;
