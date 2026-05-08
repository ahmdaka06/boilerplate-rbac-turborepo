import { Column, Entity, Index, JoinTable, ManyToMany } from 'typeorm';

import { BaseORMEntity } from '../../../common/entities';
import { PermissionEntity } from '../../permissions/entities/permission.entity';
import { UserEntity } from '../../users/entities/user.entity';

@Entity('roles')
export class RoleEntity extends BaseORMEntity {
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

    @ManyToMany(() => UserEntity, (user) => user.roles)
    users!: UserEntity[];

    @ManyToMany(() => PermissionEntity, (permission) => permission.roles)
    @JoinTable({
        name: 'role_permissions',
        joinColumn: {
            name: 'role_id',
            referencedColumnName: 'id',
        },
        inverseJoinColumn: {
            name: 'permission_id',
            referencedColumnName: 'id',
        },
    })
    permissions!: PermissionEntity[];
}