import NsdServiceInfo from '../../../../android/net/nsd/NsdServiceInfo';
import Class from '../../../../java/lang/Class';
export default interface ResolveListener {
    onResolveFailed(param0: NsdServiceInfo, param1: number): void;
    onServiceResolved(param0: NsdServiceInfo): void;
}
