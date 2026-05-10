import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { HvacJob, HvacJobSchema } from './hvac-job.schema';
import { HvacJobsService } from './hvac-jobs.service';
import { HvacJobsResolver } from './hvac-jobs.resolver';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: HvacJob.name, schema: HvacJobSchema }]),
  ],
  providers: [HvacJobsService, HvacJobsResolver],
  exports: [HvacJobsService],
})
export class HvacJobsModule {}