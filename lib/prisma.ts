import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

const getDatabaseUrl = () => {
  const connectionString = process.env.DATABASE_URL

  if (!connectionString) return undefined

  const databaseUrl = new URL(connectionString)
  const sslMode = databaseUrl.searchParams.get('sslmode')

  if (sslMode && ['prefer', 'require', 'verify-ca'].includes(sslMode)) {
    databaseUrl.searchParams.set('sslmode', 'verify-full')
  }

  return databaseUrl.toString()
}

const prismaClientSingleton = () => {
  const pool = new Pool({
    connectionString: getDatabaseUrl(),
    connectionTimeoutMillis: 3000,
  })
  const adapter = new PrismaPg(pool)
  return new PrismaClient({ adapter })
}

declare global {
  var prisma: undefined | ReturnType<typeof prismaClientSingleton>
}

const prisma = globalThis.prisma ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalThis.prisma = prisma
