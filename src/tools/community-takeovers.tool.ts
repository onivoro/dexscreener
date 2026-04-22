import { Injectable } from '@nestjs/common';
import { McpTool } from '@onivoro/server-mcp';
import { DexScreenerApiService } from '../dex-screener-api.service';

@Injectable()
export class CommunityTakeoversToolService {
  constructor(private readonly api: DexScreenerApiService) {}

  @McpTool('get_latest_community_takeovers', 'Get the latest token community takeovers from DEX Screener (rate-limit 60 requests per minute)')
  getLatest() {
    return this.api.get('/community-takeovers/latest/v1');
  }
}
