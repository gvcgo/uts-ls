import Style from '../../../android/app/Notification/Style';
import CharSequence from '../../../java/lang/CharSequence';
import Builder from '../../../android/app/Notification/Builder';
import Class from '../../../java/lang/Class';
export default class BigTextStyle extends Style {
    public static class: Class<BigTextStyle>;
    public constructor(param0: Builder);
    public constructor();
    public setSummaryText(param0: CharSequence): BigTextStyle;
    public bigText(param0: CharSequence): BigTextStyle;
    public setBigContentTitle(param0: CharSequence): BigTextStyle;
}
