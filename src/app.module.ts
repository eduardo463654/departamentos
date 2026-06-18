import { Module } from '@nestjs/common';
import { DepartmentsModule } from './departments/departments.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, DepartmentsModule],
})
export class AppModule {}
