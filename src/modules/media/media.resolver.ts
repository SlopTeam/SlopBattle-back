import {
  Args,
  ID,
  Int,
  Mutation,
  Parent,
  Query,
  ResolveField,
  Resolver,
} from '@nestjs/graphql';
import { Admin } from '../auth/decorators/admin.decorator';
import { UploadMediaInput } from './dto/media.inputs';
import { Media } from './media.entity';
import { MediaService } from './media.service';
import { mediaUrl } from './media.storage';

@Resolver(() => Media)
export class MediaResolver {
  constructor(private readonly mediaService: MediaService) {}

  // shortcut: returns every media at once; add pagination when the gallery grows past a few hundred
  @Admin()
  @Query(() => [Media], {
    description: 'Every uploaded image, newest first (back-office gallery)',
  })
  medias() {
    return this.mediaService.findAll();
  }

  @Admin()
  @Mutation(() => Media, {
    description:
      'Stores an image (PNG, JPEG or WebP, 2 MB max); pass its id as mediaId to createCard/updateCard',
  })
  uploadMedia(@Args('input') input: UploadMediaInput) {
    return this.mediaService.upload(input);
  }

  @Admin()
  @Mutation(() => Boolean, {
    description: 'Deletes an image and its file; refused while a card uses it',
  })
  deleteMedia(@Args('id', { type: () => ID }) id: number) {
    return this.mediaService.remove(id);
  }

  // shortcut: one count query per media (N+1); batch it with a DataLoader if the gallery gets slow
  @ResolveField(() => Int, { description: 'Number of cards using this image' })
  cardCount(@Parent() media: Media) {
    return this.mediaService.countCards(media.id);
  }

  @ResolveField(() => String)
  url(@Parent() media: Media) {
    return mediaUrl(media.key);
  }
}
