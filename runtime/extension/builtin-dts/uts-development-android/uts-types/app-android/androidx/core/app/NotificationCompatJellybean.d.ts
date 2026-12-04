import Bundle from '../../../android/os/Bundle';
import CharSequence from '../../../java/lang/CharSequence';
import Builder from '../../../android/app/Notification/Builder';
import PendingIntent from '../../../android/app/PendingIntent';
import Field from '../../../java/lang/reflect/Field';
import SparseArray from '../../../android/util/SparseArray';
import RemoteInput from '../../../androidx/core/app/RemoteInput';
import List from '../../../java/util/List';
import Action from '../../../androidx/core/app/NotificationCompat/Action';
import Notification from '../../../android/app/Notification';
import Class from '../../../java/lang/Class';
import Object from '../../../java/lang/Object';
export default class NotificationCompatJellybean {
    public static class: Class<NotificationCompatJellybean>;
    public static EXTRA_DATA_ONLY_REMOTE_INPUTS: string;
    public static EXTRA_ALLOW_GENERATED_REPLIES: string;
    public static TAG: string;
    public static readAction(param0: number, param1: CharSequence, param2: PendingIntent, param3: Bundle): Action;
    public static getExtras(param0: Notification): Bundle;
    public static writeActionAndGetExtras(param0: Builder, param1: Action): Bundle;
    public static getActionCount(param0: Notification): number;
    public static buildActionExtrasMap(param0: List<any>): SparseArray<any>;
    public static getActionFromBundle(param0: Bundle): Action;
    public static getAction(param0: Notification, param1: number): Action;
    public static getBundleForAction(param0: Action): Bundle;
}
