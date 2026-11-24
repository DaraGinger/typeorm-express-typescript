import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateWorkTypes1793142295226 implements MigrationInterface {
  name = 'CreateWorkTypes1793142295226';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "work_types" (
                "id" SERIAL NOT NULL,
                "name" character varying(100) NOT NULL,
                "price" numeric(10, 2) NOT NULL DEFAULT '0',
                CONSTRAINT "UQ_aa76fccf20376d8caa7c2955d86" UNIQUE ("name"),
                CONSTRAINT "PK_629764f4f43f08b045de838bedd" PRIMARY KEY ("id")
            )
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            DROP TABLE "work_types"
        `);
  }
}
