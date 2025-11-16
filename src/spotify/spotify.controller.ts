import { Body, Controller, Post } from '@nestjs/common';
import { SpotifyService } from './spotify.service';
import { ExchangeCodeDto } from './dto/exchange-code.dto';

@Controller('spotify')
export class SpotifyController {
  constructor(private spotifyService: SpotifyService) {}

  @Post('token')
  async getToken(@Body() body: ExchangeCodeDto) {
    return this.spotifyService.exchangeCodeForToken(body.code);
  }

  @Post('refresh')
  async refresh(@Body('refresh_token') refreshToken: string) {
    return this.spotifyService.refreshToken(refreshToken);
  }
}
