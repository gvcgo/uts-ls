import Consumer from '../../../java/util/function/Consumer';
import Executor from '../../../java/util/concurrent/Executor';
import RegistrationManager from '../../../android/telephony/ims/RegistrationManager';
import RegistrationCallback from '../../../android/telephony/ims/RegistrationManager/RegistrationCallback';
import CapabilityCallback from '../../../android/telephony/ims/ImsMmTelManager/CapabilityCallback';
import Class from '../../../java/lang/Class';
export default class ImsMmTelManager implements RegistrationManager {
    public static class: Class<ImsMmTelManager>;
    public static WIFI_MODE_WIFI_PREFERRED: number;
    public static WIFI_MODE_CELLULAR_PREFERRED: number;
    public static WIFI_MODE_WIFI_ONLY: number;
    static CapabilityCallback: typeof CapabilityCallback;
    public constructor();
    public registerImsRegistrationCallback(param0: Executor, param1: RegistrationCallback): void;
    public isTtyOverVolteEnabled(): boolean;
    public isVoWiFiRoamingSettingEnabled(): boolean;
    public unregisterMmTelCapabilityCallback(param0: CapabilityCallback): void;
    public isVoWiFiSettingEnabled(): boolean;
    public unregisterImsRegistrationCallback(param0: RegistrationCallback): void;
    public getRegistrationState(param0: Executor, param1: Consumer<any>): void;
    public isCrossSimCallingEnabled(): boolean;
    public registerMmTelCapabilityCallback(param0: Executor, param1: CapabilityCallback): void;
    public getRegistrationTransportType(param0: Executor, param1: Consumer<any>): void;
    public isAdvancedCallingSettingEnabled(): boolean;
    public getVoWiFiModeSetting(): number;
    public isVtSettingEnabled(): boolean;
}
