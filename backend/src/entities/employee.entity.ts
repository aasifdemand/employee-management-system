import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: "employees" })
export class Employee {

    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({ type: "varchar", length: 100 })
    name!: string;

    @Column({ type: "varchar", length: 150, unique: true })
    email!: string;

    @Column({ type: "varchar", length: 15 })
    phone!: string;


    @Column({ type: "decimal", precision: 10, scale: 2 })
    salary!: number;

    @Column({ type: "varchar", length: 50 })
    department!: string;

    @Column({ type: "varchar", length: 50 })
    position!: string;


    @Column({ type: "date" })
    joinedDate!: Date;

    // ✅ Optional but recommended
    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}