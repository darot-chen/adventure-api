import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";

import { Place } from "./place.model";

@Entity()
export class Review {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: true, type: "int" })
  place_id!: number;

  @Column()
  platform!: string;

  @Column()
  influencer_name!: string;

  @Column()
  url!: string;

  @ManyToOne(() => Place)
  @JoinColumn({ name: "place_id" })
  place!: Place;

  @CreateDateColumn()
  created_at!: Date;

  @CreateDateColumn()
  updated_at!: Date;
}

export default Review;
