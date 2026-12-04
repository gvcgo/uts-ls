import Service from '../../../android/app/Service';
import Notification from '../../../android/app/Notification';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class NotificationCompatSideChannelService extends Service {
    public static class: Class<NotificationCompatSideChannelService>;
    public constructor();
    public checkPermission(param0: number, param1: string): void;
    public cancel(param0: string, param1: number, param2: string): void;
    public notify(param0: string, param1: number, param2: string, param3: Notification): void;
    public cancelAll(param0: string): void;
    public onBind(param0: Intent): IBinder;
}
