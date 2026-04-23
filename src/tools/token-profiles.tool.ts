import { Injectable } from '@nestjs/common';
import { McpTool } from '@onivoro/server-mcp';
import { DexScreenerApiService } from '../dex-screener-api.service';

@Injectable()
export class TokenProfilesToolService {
  constructor(private readonly api: DexScreenerApiService) {}

  @McpTool({ name: 'get_latest_token_profiles', description: 'Get the latest token profiles from DEX Screener (rate-limit 60 requests per minute)' })
  getLatest() {
    return this.api.get('/token-profiles/latest/v1');
  }

  @McpTool({ name: 'get_recent_token_profile_updates', description: 'Get recently updated token profiles from DEX Screener (rate-limit 60 requests per minute)' })
  getRecentUpdates() {
    return this.api.get('/token-profiles/recent-updates/v1');
  }
}
