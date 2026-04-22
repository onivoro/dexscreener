import { Module } from '@nestjs/common';
import { McpHttpModule } from '@onivoro/server-mcp';
import { ExampleToolService } from './tools/example.tool';

@Module({
  imports: [
    McpHttpModule.registerAndServeHttp({
      metadata: { name: 'my-mcp-server', version: '0.0.1' },
    }),
  ],
  providers: [ExampleToolService],
})
export class AppModule {}
