import { Injectable } from '@nestjs/common';

@Injectable()
export class EigenAnonService {
  getHello(): string {
    return 'Hello World!';
  }
}
