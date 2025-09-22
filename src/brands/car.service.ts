import { HttpException, Injectable } from '@nestjs/common';
import { CreateCarDto } from './dto/create-car.dto';
import { Prisma } from 'generated/prisma';
import { PrismaService } from 'src/prisma/prisma.service';
import { Brand } from './entities/brand.entity';

@Injectable()
export class CarService {

    constructor(private prisma:PrismaService) {}

    async create(newCar: CreateCarDto){
        //validacion Logica de negocio
        // La placa no puede estar repetida
        let existe = await 
        this.
        prisma.
        car.
        findFirst({
            where:{plate:newCar.plate}
        })

        if(existe){
            throw new HttpException
            ('La placa ya existe', 400);
        }
        else {
        return await this.prisma.car.create({
            data: {
                plate: newCar.plate,
                release_date: new Date(newCar.release_date),
                is_available: newCar.is_available,
                price: newCar.price,
                brand:{
                    connect:{id_brand:newCar.brand_id}
                }
        }}) 
    }
    }

}