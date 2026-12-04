import Consumer from '../../../java/util/function/Consumer';
import Executor from '../../../java/util/concurrent/Executor';
import RegistrationCallback from '../../../android/telephony/ims/RegistrationManager/RegistrationCallback';
import Class from '../../../java/lang/Class';
export default interface RegistrationManager {
    static REGISTRATION_STATE_NOT_REGISTERED: number;
    static REGISTRATION_STATE_REGISTERING: number;
    static REGISTRATION_STATE_REGISTERED: number;
    static RegistrationCallback: typeof RegistrationCallback;
    registerImsRegistrationCallback(param0: Executor, param1: RegistrationCallback): void;
    unregisterImsRegistrationCallback(param0: RegistrationCallback): void;
    getRegistrationState(param0: Executor, param1: Consumer<any>): void;
    getRegistrationTransportType(param0: Executor, param1: Consumer<any>): void;
}
