import { Field, InputType } from '@nestjs/graphql';
import {
  IsBase64,
  IsBoolean,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { MAX_MEDIA_SIZE, MEDIA_TYPES } from '../media.storage';

@InputType()
export class UploadMediaInput {
  @Field({
    description: 'File content, base64-encoded (2 MB max once decoded)',
  })
  @IsBase64()
  @MaxLength(Math.ceil(MAX_MEDIA_SIZE / 3) * 4)
  data!: string;

  @Field({ description: 'image/png, image/jpeg or image/webp' })
  @IsIn(MEDIA_TYPES)
  mimeType!: string;

  @Field({
    nullable: true,
    description: 'Original file name, kept to find the image again',
  })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  name?: string;
}

@InputType()
export class MediaFilterInput {
  @Field({
    nullable: true,
    description:
      'Case-insensitive substring of the image name or of the title of a card using it',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;

  @Field({ nullable: true, description: 'true: only images no card uses' })
  @IsOptional()
  @IsBoolean()
  unused?: boolean;
}
