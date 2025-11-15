import { HttpException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosInstance, isAxiosError } from 'axios';

import { createAxiosClient } from 'src/common/axios/axios-client';
import { CreateChargeDto } from './dto/create-charge.dto';
import { PaymentRepository } from './payment.repository';
import { DjamoChargeResponse } from './types/djamo-charge-response.type';

@Injectable()
export class PaymentService {
  private logger = new Logger(PaymentService.name);
  private axiosClient: AxiosInstance;

  constructor(
    private config: ConfigService,
    private repo: PaymentRepository,
  ) {
    this.axiosClient = createAxiosClient(this.config);
  }

  async createCharge(payload: CreateChargeDto): Promise<DjamoChargeResponse> {
    try {
      const response = await this.axiosClient.post<DjamoChargeResponse>(
        '/v1/charges',
        payload,
      );

      const data = response.data;

      await this.repo.createRecord({
        externalId: payload.externalId,
        djamoChargeId: data.id,
        amount: data.amount,
        description: data.description,
        status: data.status,
      });

      return data;
    } catch (error: unknown) {
      if (isAxiosError(error)) {
        this.logger.error(
          JSON.stringify(error.response?.data || error.message, null, 2),
        );
        throw new HttpException(
          error.response?.data || error.message,
          error.response?.status || 400,
        );
      } else {
        this.logger.error((error as Error).message);
        throw new HttpException((error as Error).message, 400);
      }
    }
  }
}
