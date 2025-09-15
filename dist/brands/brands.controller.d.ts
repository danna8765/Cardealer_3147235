import { BrandsService } from './brands.service';
import { CreateBrandDto } from './dto/create-brand.dto';
export declare class BrandsController {
    private readonly BrandsService;
    constructor(BrandsService: BrandsService);
    create(newvbrand: CreateBrandDto): Promise<{
        name: string;
        id_brand: number;
    }>;
    findAll(): import("generated/prisma").Prisma.PrismaPromise<{
        name: string;
        id_brand: number;
    }[]>;
    findOne(id: number): Promise<{
        name: string;
        id_brand: number;
    } | null>;
    update(id: string): string;
    remove(id: string): {
        success: boolean;
        mensaje: void;
    };
}
