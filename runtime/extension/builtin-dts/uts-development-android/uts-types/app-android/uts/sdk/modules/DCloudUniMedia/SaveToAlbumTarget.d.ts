import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import SaveImageToPhotosAlbumOptions from '../../../../uts/sdk/modules/DCloudUniMedia/SaveImageToPhotosAlbumOptions';
import Drawable from '../../../../android/graphics/drawable/Drawable';
import File from '../../../../java/io/File';
export default class SaveToAlbumTarget extends com.bumptech.glide.request.target.CustomTarget {
    public static class: Class<SaveToAlbumTarget>;
    public constructor(param0: SaveImageToPhotosAlbumOptions, param1: boolean);
    public onResourceReady(param0: File, param1: com.bumptech.glide.request.transition.Transition | undefined): void;
    public onResourceReady(param0: Object, param1: com.bumptech.glide.request.transition.Transition): void;
    public setOptions(param0: SaveImageToPhotosAlbumOptions): void;
    public onLoadCleared(param0: Drawable | undefined): void;
    public onLoadFailed(param0: Drawable | undefined): void;
    public getSaveToAlbum(): boolean;
    public setSaveToAlbum(param0: boolean): void;
    public getOptions(): SaveImageToPhotosAlbumOptions;
}
