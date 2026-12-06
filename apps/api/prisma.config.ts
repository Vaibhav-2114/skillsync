import 'dotenv/config';
import { defineConfig as ormConfig, postgres18, postgresDriver } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

const url = new URL(process.env.DATABASE_URL!);
if (process.env.TOKEN) {
  url.password = process.env.TOKEN;
}

export default definePrismaConfig({
  orm: ormConfig({
    contract: {
      path: "./src/prisma/contract.prisma",
      requiredCapabilities: [...postgres18, ...postgresDriver],
    },
    db: {
      connection: url.toString(),
    },
  }),
});
