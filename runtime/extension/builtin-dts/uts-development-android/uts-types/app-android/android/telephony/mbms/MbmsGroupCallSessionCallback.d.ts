import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default interface MbmsGroupCallSessionCallback {
    onMiddlewareReady(): void;
    onError(param0: number, param1: string): void;
    onServiceInterfaceAvailable(param0: string, param1: number): void;
    onAvailableSaisUpdated(param0: List<any>, param1: List<any>): void;
}
