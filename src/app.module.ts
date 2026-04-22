import { Module } from '@nestjs/common';
import { McpStdioModule } from '@onivoro/server-mcp';
import { DexScreenerApiService } from './dex-screener-api.service';
import { TokenProfilesToolService } from './tools/token-profiles.tool';
import { CommunityTakeoversToolService } from './tools/community-takeovers.tool';
import { AdsToolService } from './tools/ads.tool';
import { TokenBoostsToolService } from './tools/token-boosts.tool';
import { OrdersToolService } from './tools/orders.tool';
import { PairsToolService } from './tools/pairs.tool';
import { TokensToolService } from './tools/tokens.tool';
import { TokenPairsToolService } from './tools/token-pairs.tool';
import { SearchToolService } from './tools/search.tool';
import { MetasToolService } from './tools/metas.tool';

@Module({
  imports: [
    McpStdioModule.registerAndServeStdio({
      metadata: { name: 'my-mcp-server', version: '0.0.1' },
    }),
  ],
  providers: [
    DexScreenerApiService,
    TokenProfilesToolService,
    CommunityTakeoversToolService,
    AdsToolService,
    TokenBoostsToolService,
    OrdersToolService,
    PairsToolService,
    TokensToolService,
    TokenPairsToolService,
    SearchToolService,
    MetasToolService,
  ],
})
export class AppModule {}
