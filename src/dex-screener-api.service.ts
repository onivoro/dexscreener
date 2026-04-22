import { Injectable } from '@nestjs/common';

const BASE_URL = 'https://api.dexscreener.com';

@Injectable()
export class DexScreenerApiService {
  async get(path: string): Promise<unknown> {
    const res = await fetch(`${BASE_URL}${path}`);

    if (!res.ok) {
      throw new Error(`DEX Screener API error: ${res.status} ${res.statusText}`);
    }

    return res.json();
  }
}
