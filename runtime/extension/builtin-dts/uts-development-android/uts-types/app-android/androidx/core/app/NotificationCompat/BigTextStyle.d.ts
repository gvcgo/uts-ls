import NotificationBuilderWithBuilderAccessor from '../../../../androidx/core/app/NotificationBuilderWithBuilderAccessor';
import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import Builder from '../../../../androidx/core/app/NotificationCompat/Builder';
import Class from '../../../../java/lang/Class';
import Style from '../../../../androidx/core/app/NotificationCompat/Style';
export default class BigTextStyle extends Style {
    public static class: Class<BigTextStyle>;
    public constructor(param0: Builder);
    public constructor();
    public setBigContentTitle(param0: CharSequence): BigTextStyle;
    public setSummaryText(param0: CharSequence): BigTextStyle;
    public apply(param0: NotificationBuilderWithBuilderAccessor): void;
    protected clearCompatExtraKeys(param0: Bundle): void;
    protected restoreFromCompatExtras(param0: Bundle): void;
    protected getClassName(): string;
    public addCompatExtras(param0: Bundle): void;
    public bigText(param0: CharSequence): BigTextStyle;
}
