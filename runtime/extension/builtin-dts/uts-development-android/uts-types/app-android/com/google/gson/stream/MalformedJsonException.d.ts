import Throwable from '../../../../java/lang/Throwable';
import Class from '../../../../java/lang/Class';
import IOException from '../../../../java/io/IOException';
export default class MalformedJsonException extends IOException {
    public static class: Class<MalformedJsonException>;
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}
