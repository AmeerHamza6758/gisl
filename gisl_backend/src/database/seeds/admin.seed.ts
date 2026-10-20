import { DataSource } from 'typeorm';
import { AdminRole, UserEntity } from '../../auth/entities/user.entity.js';
import * as bcrypt from 'bcrypt';

async function seedAdmin(dataSource: DataSource) {
    const repository = dataSource.getRepository(UserEntity);
    const email = (process.env.ADMIN_EMAIL);
    const password = process.env.ADMIN_PASSWORD ?? 'Admin@123';
    const name = process.env.ADMIN_NAME;

    const existingAdmin = await repository.findOne({ where: { email } });

    if (existingAdmin) {
        if (existingAdmin.role !== AdminRole.SUPER_ADMIN || !existingAdmin.isActive) {
            existingAdmin.role = AdminRole.SUPER_ADMIN;
            existingAdmin.isActive = true;
            await repository.save(existingAdmin);
            console.log(`Admin with email ${email} updated to SUPER_ADMIN`);
        } else {
            console.log(`Admin with email ${email} already exists as SUPER_ADMIN`);
        }
        return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = repository.create({
        email,
        password: hashedPassword,
        role: AdminRole.SUPER_ADMIN,
        name,
        isActive: true,
    });

    await repository.save(admin);
    console.log(`Super Admin ${email} seeded successfully`);
}

export { seedAdmin };