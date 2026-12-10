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
import { MediaFilterInput, UploadMediaInput } from './dto/media.inputs';
import { Media } from './media.entity';
import { MediaSort, MediasPage } from './models/medias-page.model';
import { MediaService } from './media.service';
import { mediaUrl } from './media.storage';

@Resolver(() => Media)
export class MediaResolver {
  constructor(private readonly mediaService: MediaService) {}

  @Admin()
  @Query(() => [Media], {
    description: 'Every uploaded image, newest first',
    deprecationReason:
      'Loads every image at once: use mediasPage (search, filter, sort, pages)',
  })
  medias() {
    return this.mediaService.findAll();
  }

  @Admin()
  @Query(() => MediasPage, {
    description: 'One page of uploaded images; pageSize is clamped to 1..100',
  })
  mediasPage(
    @Args('filter', { type: () => MediaFilterInput, nullable: true })
    filter: MediaFilterInput | undefined,
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('pageSize', { type: () => Int, defaultValue: 20 }) pageSize: number,
    @Args('sort', { type: () => MediaSort, defaultValue: MediaSort.NEWEST })
    sort: MediaSort,
  ) {
    return this.mediaService.findPage(filter, page, pageSize, sort);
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

  @ResolveField(() => String)
  url(@Parent() media: Media) {
    return mediaUrl(media.key);
  }
}
