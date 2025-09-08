import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
    getHello(): string {
        return 'O\'quv markazi API xizmatiga xush kelibsiz! 🎓📚';
    }
}
