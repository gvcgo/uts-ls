import Throwable from '../../java/lang/Throwable';
import SQLException from '../../java/sql/SQLException';
import Class from '../../java/lang/Class';
export default class SQLNonTransientException extends SQLException {
    public static class: Class<SQLNonTransientException>;
    public constructor();
    public constructor(param0: string, param1: string, param2: number, param3: Throwable);
    public constructor(param0: string, param1: string, param2: Throwable);
    public constructor(param0: string);
    public constructor(param0: string, param1: string, param2: number);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
    public constructor(param0: string, param1: string);
}
