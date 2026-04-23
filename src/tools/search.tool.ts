import { Injectable } from '@nestjs/common';
import { McpTool } from '@onivoro/server-mcp';
import { z } from 'zod';
import { DexScreenerApiService } from '../dex-screener-api.service';

const searchSchema = z.object({
  q: z.string().describe('Search query (e.g. "SOL/USDC")'),
});

@Injectable()
export class SearchToolService {
  constructor(private readonly api: DexScreenerApiService) {}

  @McpTool({ name: 'search_pairs', description: 'Search for pairs matching a query on DEX Screener (rate-limit 300 requests per minute)', schema: searchSchema })
  search({ q }: z.infer<typeof searchSchema>) {
    return this.api.get(`/latest/dex/search?q=${encodeURIComponent(q)}`);
  }
}
