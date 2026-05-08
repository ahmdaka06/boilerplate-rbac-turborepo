import { Column, Entity, Index, JoinTable, ManyToMany } from 'typeorm';

import { BaseORMEntity } from '../../../common/entities';
import { UserStatus } from '../../../common/enums';
import { RoleEntity } from '../../roles/entities/role.entity';

@Entity('users')
export class UserEntity extends BaseORMEntity {
    @Index({ unique: true })
    @Column({
        type: 'varchar',
        length: 150,
    })
    email!: string;

    @Column({
        type: 'varchar',
        length: 100,
    })
    name!: string;

    @Column({
        name: 'password_hash',
        type: 'varchar',
        length: 255,
    })
    passwordHash!: string;

    @Column({
        type: 'enum',
        enum: UserStatus,
        default: UserStatus.ACTIVE,
    })
    status!: UserStatus;

    @ManyToMany(() => RoleEntity, (role) => role.users)
    @JoinTable({
        name: 'user_roles',
        joinColumn: {
            name: 'user_id',
            referencedColumnName: 'id',
        },
        inverseJoinColumn: {
            name: 'role_id',
            referencedColumnName: 'id',
        },
    })
    roles!: RoleEntity[];
}