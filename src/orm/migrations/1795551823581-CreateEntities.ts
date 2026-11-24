import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateEntities1795551823581 implements MigrationInterface {
  name = 'CreateEntities1795551823581';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TYPE "public"."workers_position_enum" AS ENUM(
                'FOREMAN',
                'MASON',
                'CARPENTER',
                'ELECTRICIAN',
                'PLUMBER',
                'PAINTER',
                'WELDER',
                'LABORER'
            )
        `);
    await queryRunner.query(`
            CREATE TYPE "public"."workers_payment_type_enum" AS ENUM('HOURLY', 'DAILY', 'MONTHLY', 'PIECEWORK')
        `);
    await queryRunner.query(`
            CREATE TABLE "workers" (
                "id" SERIAL NOT NULL,
                "user_id" integer,
                "first_name" character varying(50) NOT NULL,
                "last_name" character varying(50) NOT NULL,
                "middle_name" character varying(50),
                "phone_number" character varying(20),
                "position" "public"."workers_position_enum" NOT NULL,
                "payment_type" "public"."workers_payment_type_enum" NOT NULL,
                "rate" numeric(10, 2) NOT NULL DEFAULT '0',
                "hire_date" date NOT NULL,
                "termination_date" date,
                CONSTRAINT "REL_e47e873d6f19443891cca73bd8" UNIQUE ("user_id"),
                CONSTRAINT "PK_e950c9aba3bd84a4f193058d838" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "completed_works" (
                "id" SERIAL NOT NULL,
                "worker_id" integer NOT NULL,
                "work_type_id" integer NOT NULL,
                "volume" numeric(10, 2) NOT NULL,
                CONSTRAINT "PK_3ef2934f3e0444452267e444c0d" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            ALTER TABLE "workers"
            ADD CONSTRAINT "FK_e47e873d6f19443891cca73bd8c" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE
            SET NULL ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "completed_works"
            ADD CONSTRAINT "FK_9ef197b7f7d035633d80c6eb562" FOREIGN KEY ("worker_id") REFERENCES "workers"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "completed_works"
            ADD CONSTRAINT "FK_e8a8a66ed3be07f6268a71e4935" FOREIGN KEY ("work_type_id") REFERENCES "work_types"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "completed_works" DROP CONSTRAINT "FK_e8a8a66ed3be07f6268a71e4935"
        `);
    await queryRunner.query(`
            ALTER TABLE "completed_works" DROP CONSTRAINT "FK_9ef197b7f7d035633d80c6eb562"
        `);
    await queryRunner.query(`
            ALTER TABLE "workers" DROP CONSTRAINT "FK_e47e873d6f19443891cca73bd8c"
        `);
    await queryRunner.query(`
            DROP TABLE "completed_works"
        `);
    await queryRunner.query(`
            DROP TABLE "workers"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."workers_payment_type_enum"
        `);
    await queryRunner.query(`
            DROP TYPE "public"."workers_position_enum"
        `);
  }
}
