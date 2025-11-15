import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';

export function createAxiosClient(config: ConfigService): AxiosInstance {
  const baseUrl = config.get<string>('djamo.baseUrl') ?? '';
  const apiKey = config.get<string>('djamo.apiKey') ?? '';
  const companyId = config.get<string>('djamo.companyId') ?? '';

  if (!baseUrl || !apiKey || !companyId) {
    throw new Error('DJAMO config variables are missing');
  }

  return axios.create({
    baseURL: baseUrl,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'X-Company-Id': companyId,
    },
  });
}
