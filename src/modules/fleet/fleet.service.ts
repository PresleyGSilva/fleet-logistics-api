import { Injectable } from '@nestjs/common';

@Injectable()
export class FleetService {
  private readonly vehicles = [];

  createVehicle(data: any) {
    const vehicle = { id: Date.now(), ...data, status: 'AVAILABLE' };
    this.vehicles.push(vehicle);
    return vehicle;
  }

  findAll() {
    return this.vehicles;
  }
}
