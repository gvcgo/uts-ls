import NsdServiceInfo from '../../../../android/net/nsd/NsdServiceInfo';
import Class from '../../../../java/lang/Class';
export default interface RegistrationListener {
    onUnregistrationFailed(param0: NsdServiceInfo, param1: number): void;
    onServiceRegistered(param0: NsdServiceInfo): void;
    onServiceUnregistered(param0: NsdServiceInfo): void;
    onRegistrationFailed(param0: NsdServiceInfo, param1: number): void;
}
