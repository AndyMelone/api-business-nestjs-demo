import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class DjamoChargeResponseDto {
  @ApiProperty({
    description: 'Identifiant unique de la charge',
    example: 'ch_abc123',
  })
  id: string;

  @ApiProperty({ description: 'Montant de la charge', example: 5000 })
  amount: number;

  @ApiPropertyOptional({
    description: 'Description de la charge',
    example: 'Paiement pour abonnement mensuel',
  })
  description?: string;

  @ApiProperty({
    description: 'Statut actuel de la charge',
    enum: ['created', 'paid', 'refunded', 'dropped'],
    example: 'created',
  })
  status: 'created' | 'paid' | 'refunded' | 'dropped';

  @ApiPropertyOptional({
    description: 'URL de paiement pour compléter la charge',
    example: 'https://pay.djamo.com/xyz',
  })
  paymentUrl?: string;

  @ApiPropertyOptional({
    description: 'Données supplémentaires liées à la charge',
    type: Object,
    example: { userId: 123 },
  })
  metadata?: Record<string, any>;
}
