import NotificationBuilderWithBuilderAccessor from '../../../../androidx/core/app/NotificationBuilderWithBuilderAccessor';
import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import Builder from '../../../../androidx/core/app/NotificationCompat/Builder';
import Class from '../../../../java/lang/Class';
import Style from '../../../../androidx/core/app/NotificationCompat/Style';
import ArrayList from '../../../../java/util/ArrayList';
export default class InboxStyle extends Style {
    public static class: Class<InboxStyle>;
    public constructor(param0: Builder);
    public constructor();
    public apply(param0: NotificationBuilderWithBuilderAccessor): void;
    public addLine(param0: CharSequence): InboxStyle;
    public setBigContentTitle(param0: CharSequence): InboxStyle;
    public setSummaryText(param0: CharSequence): InboxStyle;
    protected clearCompatExtraKeys(param0: Bundle): void;
    protected restoreFromCompatExtras(param0: Bundle): void;
    protected getClassName(): string;
}
