import Condition from '../../../android/service/notification/Condition';
import ComponentName from '../../../android/content/ComponentName';
import Service from '../../../android/app/Service';
import Uri from '../../../android/net/Uri';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import IBinder from '../../../android/os/IBinder';
export default class ConditionProviderService extends Service {
    public static class: Class<ConditionProviderService>;
    public static SERVICE_INTERFACE: string;
    public static META_DATA_CONFIGURATION_ACTIVITY: string;
    public static META_DATA_RULE_INSTANCE_LIMIT: string;
    public static EXTRA_RULE_ID: string;
    public static META_DATA_RULE_TYPE: string;
    public constructor();
    public onRequestConditions(param0: number): void;
    public onBind(param0: Intent): IBinder;
    public requestUnbind(): void;
    public notifyCondition(param0: Condition): void;
    public onConnected(): void;
    public onSubscribe(param0: Uri): void;
    public onUnsubscribe(param0: Uri): void;
    public notifyConditions(param0: Condition[]): void;
    public static requestRebind(param0: ComponentName): void;
}
