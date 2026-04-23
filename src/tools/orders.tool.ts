import { Injectable } from '@nestjs/common';
import { McpTool } from '@onivoro/server-mcp';
import { z } from 'zod';
import { DexScreenerApiService } from '../dex-screener-api.service';

const ordersSchema = z.object({
  chainId: z.string().describe('The blockchain chain ID (e.g. "solana")'),
  tokenAddress: z.string().describe('The token address'),
});

@Injectable()
export class OrdersToolService {
  constructor(private readonly api: DexScreenerApiService) {}

  @McpTool({ name: 'get_orders_for_token', description: 'Check orders paid for a token on DEX Screener (rate-limit 60 requests per minute)', schema: ordersSchema })
  getOrders({ chainId, tokenAddress }: z.infer<typeof ordersSchema>) {
    return this.api.get(`/orders/v1/${encodeURIComponent(chainId)}/${encodeURIComponent(tokenAddress)}`);
  }
}
