import Throwable from '../../java/lang/Throwable';
import IOException from '../../java/io/IOException';
import Class from '../../java/lang/Class';
import RuntimeException from '../../java/lang/RuntimeException';
export default class UncheckedIOException extends RuntimeException {
    public static class: Class<UncheckedIOException>;
    public constructor(param0: IOException);
    public constructor(param0: string, param1: IOException);
    public getCause(): Throwable;
    public getCause(): IOException;
}
