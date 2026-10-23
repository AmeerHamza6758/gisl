import { IsInt, IsOptional, Max, Min } from 'class-validator';

/** Base for list query DTOs: `class QueryXDto extends PaginationQueryDto { ... }` */
export class PaginationQueryDto {
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number = 20;
}
