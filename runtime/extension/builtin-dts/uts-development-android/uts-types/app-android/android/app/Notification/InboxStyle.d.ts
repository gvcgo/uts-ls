import Style from '../../../android/app/Notification/Style';
import CharSequence from '../../../java/lang/CharSequence';
import Builder from '../../../android/app/Notification/Builder';
import Class from '../../../java/lang/Class';
export default class InboxStyle extends Style {
    public static class: Class<InboxStyle>;
    public constructor(param0: Builder);
    public constructor();
    public addLine(param0: CharSequence): InboxStyle;
    public setBigContentTitle(param0: CharSequence): InboxStyle;
    public setSummaryText(param0: CharSequence): InboxStyle;
}
