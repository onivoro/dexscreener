import { Injectable } from '@nestjs/common';
import { McpTool } from '@onivoro/server-mcp';
import { z } from 'zod';
import { DexScreenerApiService } from '../dex-screener-api.service';

const tokenPairsSchema = z.object({
  chainId: z.string().describe('The blockchain chain ID (e.g. "solana")'),
  tokenAddress: z.string().describe('The token address'),
});

@Injectable()
export class TokenPairsToolService {
  constructor(private readonly api: DexScreenerApiService) {}

  @McpTool({ name: 'get_pools_for_token', description: 'Get the pools (liquidity pairs) of a given token address from DEX Screener (rate-limit 300 requests per minute)', schema: tokenPairsSchema })
  getTokenPairs({ chainId, tokenAddress }: z.infer<typeof tokenPairsSchema>) {
    return this.api.get(`/token-pairs/v1/${encodeURIComponent(chainId)}/${encodeURIComponent(tokenAddress)}`);
  }
}
