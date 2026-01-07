import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('status')
@Controller()
export class AppController {
  @Get('status')
  getStatus() {
    return { status: 'ok' };
  }
}
