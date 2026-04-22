import { Injectable } from '@nestjs/common';
import { McpTool } from '@onivoro/server-mcp';
import { z } from 'zod';

const helloSchema = z.object({
  name: z.string().describe('The name to greet'),
});

@Injectable()
export class ExampleToolService {
  @McpTool('hello', 'Says hello to a name', helloSchema)
  async hello(params: z.infer<typeof helloSchema>) {
    return `Hello, ${params.name}!`;
  }
}
