import { Injectable } from '@nestjs/common';
import { McpTool } from '@onivoro/server-mcp';
import { z } from 'zod';
import { DexScreenerApiService } from '../dex-screener-api.service';

const tokensSchema = z.object({
  chainId: z.string().describe('The blockchain chain ID (e.g. "solana")'),
  tokenAddresses: z
    .string()
    .describe(
      'One or multiple comma-separated token addresses (up to 30 addresses)',
    ),
});

@Injectable()
export class TokensToolService {
  constructor(private readonly api: DexScreenerApiService) {}

  @McpTool({ name: 'get_pairs_by_token_address', description: 'Get one or multiple pairs by token address from DEX Screener (rate-limit 300 requests per minute)', schema: tokensSchema })
  getTokens({ chainId, tokenAddresses }: z.infer<typeof tokensSchema>) {
    return this.api.get(`/tokens/v1/${encodeURIComponent(chainId)}/${encodeURIComponent(tokenAddresses)}`);
  }
}
