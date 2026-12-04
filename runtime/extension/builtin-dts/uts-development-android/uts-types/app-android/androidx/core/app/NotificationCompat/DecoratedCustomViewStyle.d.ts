import RemoteViews from '../../../../android/widget/RemoteViews';
import List from '../../../../java/util/List';
import NotificationBuilderWithBuilderAccessor from '../../../../androidx/core/app/NotificationBuilderWithBuilderAccessor';
import Action from '../../../../androidx/core/app/NotificationCompat/Action';
import Class from '../../../../java/lang/Class';
import Style from '../../../../androidx/core/app/NotificationCompat/Style';
export default class DecoratedCustomViewStyle extends Style {
    public static class: Class<DecoratedCustomViewStyle>;
    public constructor();
    public displayCustomViewInline(): boolean;
    public apply(param0: NotificationBuilderWithBuilderAccessor): void;
    public makeHeadsUpContentView(param0: NotificationBuilderWithBuilderAccessor): RemoteViews;
    public makeContentView(param0: NotificationBuilderWithBuilderAccessor): RemoteViews;
    public makeBigContentView(param0: NotificationBuilderWithBuilderAccessor): RemoteViews;
    protected getClassName(): string;
}
