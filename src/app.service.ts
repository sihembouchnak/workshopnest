import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  getHelloSihem(): string {
    return 'Hello Sihem Bouchnak!';
  }
}
