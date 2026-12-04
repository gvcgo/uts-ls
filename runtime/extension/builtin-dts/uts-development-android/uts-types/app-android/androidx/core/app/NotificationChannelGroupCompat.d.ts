import Builder from '../../../androidx/core/app/NotificationChannelGroupCompat/Builder';
import List from '../../../java/util/List';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
import NotificationChannelGroup from '../../../android/app/NotificationChannelGroup';
export default class NotificationChannelGroupCompat {
    public static class: Class<NotificationChannelGroupCompat>;
    public mDescription: string;
    public mName: CharSequence;
    public mId: string;
    static Builder: typeof Builder;
    public constructor(param0: NotificationChannelGroup, param1: List<any>);
    public constructor(param0: string);
    public constructor(param0: NotificationChannelGroup);
    public getId(): string;
    public getDescription(): string;
    public isBlocked(): boolean;
    public getChannels(): List<any>;
    public getNotificationChannelGroup(): NotificationChannelGroup;
    public getName(): CharSequence;
    public toBuilder(): Builder;
}
