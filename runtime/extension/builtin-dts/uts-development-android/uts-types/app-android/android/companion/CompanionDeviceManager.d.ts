import List from '../../java/util/List';
import ComponentName from '../../android/content/ComponentName';
import Handler from '../../android/os/Handler';
import Class from '../../java/lang/Class';
import Callback from '../../android/companion/CompanionDeviceManager/Callback';
import AssociationRequest from '../../android/companion/AssociationRequest';
export default class CompanionDeviceManager {
    public static class: Class<CompanionDeviceManager>;
    public static EXTRA_DEVICE: string;
    static Callback: typeof Callback;
    public constructor();
    public associate(param0: AssociationRequest, param1: Callback, param2: Handler): void;
    public stopObservingDevicePresence(param0: string): void;
    public hasNotificationAccess(param0: ComponentName): boolean;
    public disassociate(param0: string): void;
    public startObservingDevicePresence(param0: string): void;
    public requestNotificationAccess(param0: ComponentName): void;
    public getAssociations(): List<any>;
}
