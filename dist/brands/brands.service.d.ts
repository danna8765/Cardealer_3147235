import { CreateBrandDto } from './dto/create-brand.dto';
import { UpdateBrandDto } from './dto/update-brand.dto';
import { PrismaService } from 'src/prisma/prisma.service';
export declare class BrandsService {
    private prisma;
    constructor(prisma: PrismaService);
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
    update(id: number, updateBrandDto: UpdateBrandDto): void;
    remove(id: number): void;
}
