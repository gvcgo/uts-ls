import Throwable from '../../java/lang/Throwable';
import Error from '../../java/lang/Error';
import Class from '../../java/lang/Class';
export default class LinkageError extends Error {
    public static class: Class<LinkageError>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: string, param1: Throwable);
}
