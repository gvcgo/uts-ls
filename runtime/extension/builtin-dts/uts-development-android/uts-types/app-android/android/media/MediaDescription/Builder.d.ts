import MediaDescription from '../../../android/media/MediaDescription';
import Bundle from '../../../android/os/Bundle';
import CharSequence from '../../../java/lang/CharSequence';
import Bitmap from '../../../android/graphics/Bitmap';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setTitle(param0: CharSequence): Builder;
    public setDescription(param0: CharSequence): Builder;
    public setMediaUri(param0: Uri): Builder;
    public setExtras(param0: Bundle): Builder;
    public setIconBitmap(param0: Bitmap): Builder;
    public setSubtitle(param0: CharSequence): Builder;
    public setMediaId(param0: string): Builder;
    public build(): MediaDescription;
    public setIconUri(param0: Uri): Builder;
}
