import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import GetImageInfoOptions from '../../../../uts/sdk/modules/DCloudUniMedia/GetImageInfoOptions';
import Drawable from '../../../../android/graphics/drawable/Drawable';
import File from '../../../../java/io/File';
export default class ImageInfoTarget extends com.bumptech.glide.request.target.CustomTarget {
    public static class: Class<ImageInfoTarget>;
    public constructor(param0: GetImageInfoOptions);
    public onResourceReady(param0: File, param1: com.bumptech.glide.request.transition.Transition | undefined): void;
    public setOptions(param0: GetImageInfoOptions): void;
    public onResourceReady(param0: Object, param1: com.bumptech.glide.request.transition.Transition): void;
    public onLoadCleared(param0: Drawable | undefined): void;
    public onLoadFailed(param0: Drawable | undefined): void;
    public getOptions(): GetImageInfoOptions;
}
