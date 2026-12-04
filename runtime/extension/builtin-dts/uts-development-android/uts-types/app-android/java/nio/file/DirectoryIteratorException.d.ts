import Throwable from '../../../java/lang/Throwable';
import IOException from '../../../java/io/IOException';
import Class from '../../../java/lang/Class';
import ConcurrentModificationException from '../../../java/util/ConcurrentModificationException';
export default class DirectoryIteratorException extends ConcurrentModificationException {
    public static class: Class<DirectoryIteratorException>;
    public constructor(param0: IOException);
    public getCause(): Throwable;
    public getCause(): IOException;
}
