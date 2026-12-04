import Style from '../../../android/app/Notification/Style';
import CharSequence from '../../../java/lang/CharSequence';
import Bitmap from '../../../android/graphics/Bitmap';
import Builder from '../../../android/app/Notification/Builder';
import Class from '../../../java/lang/Class';
import Icon from '../../../android/graphics/drawable/Icon';
export default class BigPictureStyle extends Style {
    public static class: Class<BigPictureStyle>;
    public constructor(param0: Builder);
    public constructor();
    public setSummaryText(param0: CharSequence): BigPictureStyle;
    public bigLargeIcon(param0: Bitmap): BigPictureStyle;
    public setContentDescription(param0: CharSequence): BigPictureStyle;
    public bigPicture(param0: Bitmap): BigPictureStyle;
    public showBigPictureWhenCollapsed(param0: boolean): BigPictureStyle;
    public setBigContentTitle(param0: CharSequence): BigPictureStyle;
    public bigPicture(param0: Icon): BigPictureStyle;
    public bigLargeIcon(param0: Icon): BigPictureStyle;
}
