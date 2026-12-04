import Bundle from '../../../../android/os/Bundle';
import Default from '../../../../android/support/v4/os/IResultReceiver/Default';
import Stub from '../../../../android/support/v4/os/IResultReceiver/Stub';
import IInterface from '../../../../android/os/IInterface';
import Class from '../../../../java/lang/Class';
export default interface IResultReceiver extends IInterface {
    static Stub: typeof Stub;
    static Default: typeof Default;
    send(param0: number, param1: Bundle): void;
}
