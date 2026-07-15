import { Module } from '@nestjs/common';
import { EmbolController } from './embol.controller';
import { EmbolService } from './embol.service';

@Module({
  controllers: [EmbolController],
  providers: [EmbolService],
})
export class EmbolModule {}
