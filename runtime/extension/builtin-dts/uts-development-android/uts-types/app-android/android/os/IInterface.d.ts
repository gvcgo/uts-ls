import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default interface IInterface {
    asBinder(): IBinder;
}
