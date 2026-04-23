import { Injectable } from '@nestjs/common';
import { McpTool } from '@onivoro/server-mcp';
import { z } from 'zod';
import { DexScreenerApiService } from '../dex-screener-api.service';

const metaBySlugSchema = z.object({
  slug: z.string().describe('The meta slug (e.g. "ai")'),
});

@Injectable()
export class MetasToolService {
  constructor(private readonly api: DexScreenerApiService) {}

  @McpTool({ name: 'get_trending_metas', description: 'Get trending metas from DEX Screener (rate-limit 60 requests per minute)' })
  getTrending() {
    return this.api.get('/metas/trending/v1');
  }

  @McpTool({ name: 'get_meta_by_slug', description: 'Get meta information and pairs for a given slug from DEX Screener (rate-limit 60 requests per minute)', schema: metaBySlugSchema })
  getBySlug({ slug }: z.infer<typeof metaBySlugSchema>) {
    return this.api.get(`/metas/meta/v1/${encodeURIComponent(slug)}`);
  }
}
