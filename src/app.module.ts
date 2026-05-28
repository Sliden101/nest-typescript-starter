import { Module } from '@nestjs/common';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from "./auth";
import { EigenModule } from "./eigen/eigen.module";
@Module({
  imports: [
    AuthModule.forRoot({
      auth,
      disableTrustedOriginsCors: true,
    }),
    EigenModule,
  ],
})
export class AppModule { }
