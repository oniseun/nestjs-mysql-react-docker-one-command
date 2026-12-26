import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthController } from './health/health.controller.js';
import { NotesModule } from './notes/notes.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const isProduction = config.get<string>('NODE_ENV') === 'production';
        return {
          type: 'mysql' as const,
          host: config.get<string>('DATABASE_HOST', 'localhost'),
          port: Number(config.get<string>('DATABASE_PORT', '3306')),
          username: config.get<string>('DATABASE_USERNAME', 'app'),
          password: config.get<string>('DATABASE_PASSWORD', 'app'),
          database: config.get<string>('DATABASE_NAME', 'notes'),
          autoLoadEntities: true,
          // Fine for local development. Use migrations in staging and production.
          synchronize: !isProduction,
          // MySQL 8.4 asks for its public key on a fresh caching_sha2_password login.
          // Acceptable on a local Docker network. Use TLS in production instead.
          extra: { allowPublicKeyRetrieval: !isProduction },
        };
      },
    }),
    NotesModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
