import MediaItem from '../../../../android/media/browse/MediaBrowser/MediaItem';
import Class from '../../../../java/lang/Class';
export default class ItemCallback {
    public static class: Class<ItemCallback>;
    public constructor();
    public onItemLoaded(param0: MediaItem): void;
    public onError(param0: string): void;
}
