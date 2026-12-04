import Class from '../../../../java/lang/Class';
import IkeSessionConfiguration from '../../../../android/net/ipsec/ike/IkeSessionConfiguration';
import IkeException from '../../../../android/net/ipsec/ike/exceptions/IkeException';
export default interface IkeSessionCallback {
    onClosed(): void;
    onOpened(param0: IkeSessionConfiguration): void;
    onClosedWithException(param0: IkeException): void;
    onError(param0: IkeException): void;
}
