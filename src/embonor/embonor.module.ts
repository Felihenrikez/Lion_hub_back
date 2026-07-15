import { Module } from '@nestjs/common';
import { EmbonorController } from './embonor.controller';
import { EmbonorService } from './embonor.service';

@Module({
  controllers: [EmbonorController],
  providers: [EmbonorService],
})
export class EmbonorModule {}
