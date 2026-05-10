import { Module } from '@nestjs/common';
import { TtsService } from './tts.service';
import { TtsResolver } from './tts.resolver';

@Module({
  providers: [TtsService, TtsResolver],
  exports: [TtsService],
})
export class TtsModule {}