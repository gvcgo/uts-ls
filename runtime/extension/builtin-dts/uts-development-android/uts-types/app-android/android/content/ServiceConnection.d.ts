import ComponentName from '../../android/content/ComponentName';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default interface ServiceConnection {
    onServiceDisconnected(param0: ComponentName): void;
    onBindingDied(param0: ComponentName): void;
    onNullBinding(param0: ComponentName): void;
    onServiceConnected(param0: ComponentName, param1: IBinder): void;
}
