import Parcelable from '../../../../android/os/Parcelable';
import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import Style from '../../../../androidx/core/app/NotificationCompat/Style';
import NotificationBuilderWithBuilderAccessor from '../../../../androidx/core/app/NotificationBuilderWithBuilderAccessor';
import IconCompat from '../../../../androidx/core/graphics/drawable/IconCompat';
import Bitmap from '../../../../android/graphics/Bitmap';
import Builder from '../../../../androidx/core/app/NotificationCompat/Builder';
import Class from '../../../../java/lang/Class';
export default class BigPictureStyle extends Style {
    public static class: Class<BigPictureStyle>;
    public constructor(param0: Builder);
    public constructor();
    public bigPicture(param0: Bitmap): BigPictureStyle;
    public bigLargeIcon(param0: Bitmap): BigPictureStyle;
    public apply(param0: NotificationBuilderWithBuilderAccessor): void;
    protected clearCompatExtraKeys(param0: Bundle): void;
    public setBigContentTitle(param0: CharSequence): BigPictureStyle;
    public setSummaryText(param0: CharSequence): BigPictureStyle;
    protected restoreFromCompatExtras(param0: Bundle): void;
    protected getClassName(): string;
}
