import { Injectable } from '@nestjs/common';

@Injectable()
export class EigenHelloWorldService {
  getHello(): string {
    return 'Hello World!';
  }
}
