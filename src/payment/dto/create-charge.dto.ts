import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';

export class CreateChargeDto {
  @ApiProperty({
    description: 'Montant de la charge en centimes ou unité locale',
    example: 5000,
  })
  @IsNumber()
  amount: number;

  @ApiProperty({
    description: 'Identifiant externe unique de la charge',
    example: 'order_12345',
  })
  @IsString()
  externalId: string;

  @ApiPropertyOptional({
    description: 'Description de la charge',
    example: 'Paiement pour abonnement mensuel',
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    description: 'URL de redirection si la charge est annulée',
    example: 'https://yourapp.com/canceled',
  })
  @IsUrl()
  onCanceledRedirectionUrl: string;

  @ApiProperty({
    description: 'URL de redirection si la charge est complétée',
    example: 'https://yourapp.com/completed',
  })
  @IsUrl()
  onCompletedRedirectionUrl: string;

  @ApiPropertyOptional({
    description: 'Informations supplémentaires liées à la charge',
    type: Object,
    example: { userId: 123 },
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}
