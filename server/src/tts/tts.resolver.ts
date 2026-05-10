import { Resolver, Mutation, Query, Args, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { TtsService, SpeechResult, SynthesizeSpeechInput } from './tts.service';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';

@Resolver()
export class TtsResolver {
  constructor(private readonly ttsService: TtsService) {}

  @Mutation(() => SpeechResult)
  @UseGuards(GqlAuthGuard)
  async synthesizeSpeech(
    @Context() context: any,
    @Args('input') input: SynthesizeSpeechInput,
  ): Promise<SpeechResult> {
    return this.ttsService.synthesizeSpeech(input);
  }

  @Query(() => [String])
  @UseGuards(GqlAuthGuard)
  async availableVoices(): Promise<string[]> {
    return this.ttsService.getAvailableVoices();
  }
}