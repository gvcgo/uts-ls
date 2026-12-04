import Throwable from '../../java/lang/Throwable';
import SocketException from '../../java/net/SocketException';
import IOException from '../../java/io/IOException';
import Class from '../../java/lang/Class';
import Exception from '../../java/lang/Exception';
export default class ErrnoException extends Exception {
    public static class: Class<ErrnoException>;
    public errno: number;
    public constructor(param0: string, param1: number, param2: Throwable);
    public constructor(param0: string, param1: number);
    public rethrowAsSocketException(): SocketException;
    public rethrowAsIOException(): IOException;
    public getMessage(): string;
}
