import { Controller, Get, Post, Body } from '@nestjs/common';
import { FleetService } from './fleet.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('fleet')
@Controller('fleet')
export class FleetController {
  constructor(private readonly fleetService: FleetService) {}

  @Post('vehicles')
  @ApiOperation({ summary: 'Register a new vehicle to the fleet' })
  create(@Body() createDto: any) {
    return this.fleetService.createVehicle(createDto);
  }

  @Get('vehicles')
  @ApiOperation({ summary: 'Get all vehicles' })
  findAll() {
    return this.fleetService.findAll();
  }
}
