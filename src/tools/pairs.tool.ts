import { Injectable } from '@nestjs/common';
import { McpTool } from '@onivoro/server-mcp';
import { z } from 'zod';
import { DexScreenerApiService } from '../dex-screener-api.service';

const pairsSchema = z.object({
  chainId: z.string().describe('The blockchain chain ID (e.g. "solana")'),
  pairId: z.string().describe('The pair address'),
});

@Injectable()
export class PairsToolService {
  constructor(private readonly api: DexScreenerApiService) {}

  @McpTool({ name: 'get_pairs_by_chain_and_pair_address', description: 'Get one or multiple pairs by chain and pair address from DEX Screener (rate-limit 300 requests per minute)', schema: pairsSchema })
  getPairs({ chainId, pairId }: z.infer<typeof pairsSchema>) {
    return this.api.get(`/latest/dex/pairs/${encodeURIComponent(chainId)}/${encodeURIComponent(pairId)}`);
  }
}
