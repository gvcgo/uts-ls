import Bundle from '../../../../android/os/Bundle';
import Bitmap from '../../../../android/graphics/Bitmap';
import Builder from '../../../../androidx/core/app/NotificationCompat/Builder';
import Extender from '../../../../androidx/core/app/NotificationCompat/Extender';
import Notification from '../../../../android/app/Notification';
import UnreadConversation from '../../../../androidx/core/app/NotificationCompat/CarExtender/UnreadConversation';
import Class from '../../../../java/lang/Class';
export default class CarExtender implements Extender {
    public static class: Class<CarExtender>;
    public static EXTRA_CAR_EXTENDER: string;
    public static EXTRA_INVISIBLE_ACTIONS: string;
    static UnreadConversation: typeof UnreadConversation;
    public constructor(param0: Notification);
    public constructor();
    public getLargeIcon(): Bitmap;
    public setColor(param0: number): CarExtender;
    public setLargeIcon(param0: Bitmap): CarExtender;
    public setUnreadConversation(param0: UnreadConversation): CarExtender;
    public getColor(): number;
    public getUnreadConversation(): UnreadConversation;
    public extend(param0: Builder): Builder;
}
