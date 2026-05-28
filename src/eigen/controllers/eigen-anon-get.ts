import { Controller, Get } from '@nestjs/common';
import { AllowAnonymous } from "@thallesp/nestjs-better-auth";
import { EigenAnonService } from '../services';

@Controller("eigen")
export class EigenAnonController {
  constructor(private readonly appService: EigenAnonService) { }

  @Get("anon")
  @AllowAnonymous()

  getHello(): string {
    return this.appService.getHello();
  }
}
