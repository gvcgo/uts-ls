import Throwable from '../../java/lang/Throwable';
import SQLNonTransientException from '../../java/sql/SQLNonTransientException';
import Class from '../../java/lang/Class';
export default class SQLIntegrityConstraintViolationException extends SQLNonTransientException {
    public static class: Class<SQLIntegrityConstraintViolationException>;
    public constructor();
    public constructor(param0: string, param1: string, param2: number, param3: Throwable);
    public constructor(param0: string, param1: string, param2: Throwable);
    public constructor(param0: string);
    public constructor(param0: string, param1: string, param2: number);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
    public constructor(param0: string, param1: string);
}
