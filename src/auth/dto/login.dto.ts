import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'admin' })
  @IsString()
  @IsNotEmpty()
  username!: string;

  @ApiProperty({ example: 'admin' })
  @IsString()
  @IsNotEmpty()
  password!: string;
}

export class AuthUserDto {
  @ApiProperty({ example: 'admin' })
  username!: string;

  @ApiProperty({
    example: ['embonor'],
    type: [String],
    description: 'Roles de acceso a clientes (`admin` ve todos)',
  })
  roles!: string[];
}

export class LoginResponseDto {
  @ApiProperty({
    description: 'JWT usado por el front (AuthService guarda response.token)',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  token!: string;

  @ApiProperty({
    description: 'Alias de token (contrato BACKEND_NESTJS.md)',
  })
  accessToken!: string;

  @ApiProperty({ example: 3600 })
  expiresIn!: number;

  @ApiProperty({ type: AuthUserDto })
  user!: AuthUserDto;
}
