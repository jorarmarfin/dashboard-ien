import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ApplicantsModule } from './applicants/applicants.module';

@Module({
  imports: [ApplicantsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
