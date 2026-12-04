import AndroidException from '../../android/util/AndroidException';
import Class from '../../java/lang/Class';
import RuntimeException from '../../java/lang/RuntimeException';
export default class RemoteException extends AndroidException {
    public static class: Class<RemoteException>;
    public constructor();
    public constructor(param0: string);
    public rethrowFromSystemServer(): RuntimeException;
    public rethrowAsRuntimeException(): RuntimeException;
}
