import { Column, Entity, Index, ManyToMany } from 'typeorm';

import { BaseORMEntity } from '../../../common/entities';
import { RoleEntity } from '../../roles/entities/role.entity';

@Entity('permissions')
export class PermissionEntity extends BaseORMEntity {
    @Index({ unique: true })
    @Column({
        type: 'varchar',
        length: 100,
    })
    name!: string;

    @Column({
        type: 'varchar',
        length: 150,
        nullable: true,
    })
    description!: string | null;

    @ManyToMany(() => RoleEntity, (role) => role.permissions)
    roles!: RoleEntity[];
}