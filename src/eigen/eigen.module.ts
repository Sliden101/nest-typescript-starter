import { Module } from "@nestjs/common"
import { EigenAnonService, EigenHelloWorldService } from "./services";
import { EigenAnonController, EigenHelloWorldController } from "./controllers";

@Module({
  controllers: [
    EigenHelloWorldController,
    EigenAnonController,
  ],
  providers: [
    EigenHelloWorldService,
    EigenAnonService,
  ],
})

export class EigenModule { }

