import RemoteViews from '../../../android/widget/RemoteViews';
import Context from '../../../android/content/Context';
import Bundle from '../../../android/os/Bundle';
import Builder from '../../../android/app/Notification/Builder';
import List from '../../../java/util/List';
import NotificationBuilderWithBuilderAccessor from '../../../androidx/core/app/NotificationBuilderWithBuilderAccessor';
import Action from '../../../androidx/core/app/NotificationCompat/Action';
import Builder from '../../../androidx/core/app/NotificationCompat/Builder';
import Notification from '../../../android/app/Notification';
import Class from '../../../java/lang/Class';
export default class NotificationCompatBuilder implements NotificationBuilderWithBuilderAccessor {
    public static class: Class<NotificationCompatBuilder>;
    public constructor(param0: Builder);
    public build(): Notification;
    public getContext(): Context;
    public getBuilder(): Builder;
    protected buildInternal(): Notification;
}
