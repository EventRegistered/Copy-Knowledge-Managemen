// application/ports/image-storage.port.ts
export interface ImageStorage {
  saveFromUrl(
    imageUrl: string,
    contentId: string
  ): Promise<string>; // returns local URL
}
