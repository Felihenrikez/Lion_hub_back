import { Module } from '@nestjs/common';
import { PolpaicoController } from './polpaico.controller';
import { PolpaicoService } from './polpaico.service';

@Module({
  controllers: [PolpaicoController],
  providers: [PolpaicoService],
})
export class PolpaicoModule {}
