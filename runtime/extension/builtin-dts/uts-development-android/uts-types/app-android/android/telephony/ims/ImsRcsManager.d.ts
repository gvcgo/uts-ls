import Consumer from '../../../java/util/function/Consumer';
import RcsUceAdapter from '../../../android/telephony/ims/RcsUceAdapter';
import Executor from '../../../java/util/concurrent/Executor';
import RegistrationCallback from '../../../android/telephony/ims/RegistrationManager/RegistrationCallback';
import Class from '../../../java/lang/Class';
export default class ImsRcsManager {
    public static class: Class<ImsRcsManager>;
    public static ACTION_SHOW_CAPABILITY_DISCOVERY_OPT_IN: string;
    public constructor();
    public registerImsRegistrationCallback(param0: Executor, param1: RegistrationCallback): void;
    public unregisterImsRegistrationCallback(param0: RegistrationCallback): void;
    public getRegistrationState(param0: Executor, param1: Consumer<any>): void;
    public getRegistrationTransportType(param0: Executor, param1: Consumer<any>): void;
    public getUceAdapter(): RcsUceAdapter;
}
