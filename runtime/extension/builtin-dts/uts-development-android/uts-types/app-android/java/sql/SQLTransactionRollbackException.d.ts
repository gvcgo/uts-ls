import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
import SQLTransientException from '../../java/sql/SQLTransientException';
export default class SQLTransactionRollbackException extends SQLTransientException {
    public static class: Class<SQLTransactionRollbackException>;
    public constructor();
    public constructor(param0: string, param1: string, param2: number, param3: Throwable);
    public constructor(param0: string, param1: string, param2: Throwable);
    public constructor(param0: string);
    public constructor(param0: string, param1: string, param2: number);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
    public constructor(param0: string, param1: string);
}
