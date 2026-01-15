import apiClient from './client'

export type ShortUrl = {
  id: number
  original_url: string
  short_url: string
  created_at: string
  user?: {
    email: string
  }
}

export class UrlService {
    
  static async getUrls(): Promise<ShortUrl[]> {
    const res = await apiClient.get('/urls')
    return res.data
  }

  static async createShortUrl(originalUrl: string): Promise<ShortUrl> {
    const res = await apiClient.post('/urls', {
      original_url: originalUrl,
    })
    return res.data
  }
}
