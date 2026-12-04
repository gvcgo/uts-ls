import Class from '../../../../java/lang/Class';
import ChildSessionConfiguration from '../../../../android/net/ipsec/ike/ChildSessionConfiguration';
import IpSecTransform from '../../../../android/net/IpSecTransform';
import IkeException from '../../../../android/net/ipsec/ike/exceptions/IkeException';
export default interface ChildSessionCallback {
    onClosed(): void;
    onClosedWithException(param0: IkeException): void;
    onIpSecTransformCreated(param0: IpSecTransform, param1: number): void;
    onIpSecTransformDeleted(param0: IpSecTransform, param1: number): void;
    onOpened(param0: ChildSessionConfiguration): void;
}
