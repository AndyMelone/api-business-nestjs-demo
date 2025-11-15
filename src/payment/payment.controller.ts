import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateChargeDto } from './dto/create-charge.dto';

import { DjamoChargeResponseDto } from './dto/djamo-charge-response.dto';
import { PaymentService } from './payment.service';

@ApiTags('Payments')
@Controller('payments')
export class PaymentController {
  constructor(private service: PaymentService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une charge' })
  @ApiResponse({
    status: 201,
    description: 'Charge créée avec succès',
    type: DjamoChargeResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Erreur lors de la création de la charge',
  })
  create(@Body() dto: CreateChargeDto) {
    return this.service.createCharge(dto);
  }
}
