import { Injectable } from '@nestjs/common';
import { McpTool } from '@onivoro/server-mcp';
import { DexScreenerApiService } from '../dex-screener-api.service';

@Injectable()
export class AdsToolService {
  constructor(private readonly api: DexScreenerApiService) {}

  @McpTool({ name: 'get_latest_ads', description: 'Get the latest ads from DEX Screener (rate-limit 60 requests per minute)' })
  getLatest() {
    return this.api.get('/ads/latest/v1');
  }
}
