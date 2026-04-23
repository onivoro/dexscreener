import { Injectable } from '@nestjs/common';
import { McpTool } from '@onivoro/server-mcp';
import { DexScreenerApiService } from '../dex-screener-api.service';

@Injectable()
export class TokenBoostsToolService {
  constructor(private readonly api: DexScreenerApiService) {}

  @McpTool({ name: 'get_latest_boosted_tokens', description: 'Get the latest boosted tokens from DEX Screener (rate-limit 60 requests per minute)' })
  getLatest() {
    return this.api.get('/token-boosts/latest/v1');
  }

  @McpTool({ name: 'get_top_boosted_tokens', description: 'Get the tokens with most active boosts from DEX Screener (rate-limit 60 requests per minute)' })
  getTop() {
    return this.api.get('/token-boosts/top/v1');
  }
}
