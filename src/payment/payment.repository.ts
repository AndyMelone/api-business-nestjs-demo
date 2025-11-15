import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ChargeEntity } from '../database/entities/charge.entity';

@Injectable()
export class PaymentRepository {
  constructor(
    @InjectRepository(ChargeEntity)
    private repo: Repository<ChargeEntity>,
  ) {}

  createRecord(data: Partial<ChargeEntity>) {
    const record = this.repo.create(data);
    return this.repo.save(record);
  }
}
