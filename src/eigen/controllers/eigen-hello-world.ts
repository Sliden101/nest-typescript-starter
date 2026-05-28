import { Controller, Get } from '@nestjs/common';
import { EigenHelloWorldService } from '../services';

@Controller("eigen")
export class EigenHelloWorldController {
  constructor(private readonly appService: EigenHelloWorldService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
