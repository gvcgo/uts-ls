import RemoteViews from '../../../android/widget/RemoteViews';
import CharSequence from '../../../java/lang/CharSequence';
import Builder from '../../../android/app/Notification/Builder';
import Notification from '../../../android/app/Notification';
import Class from '../../../java/lang/Class';
export default class Style {
    public static class: Class<Style>;
    protected mBuilder: Builder;
    public constructor();
    public build(): Notification;
    protected getStandardView(param0: number): RemoteViews;
    public setBuilder(param0: Builder): void;
    protected checkBuilder(): void;
    protected internalSetBigContentTitle(param0: CharSequence): void;
    protected internalSetSummaryText(param0: CharSequence): void;
}
