import Throwable from '../../java/lang/Throwable';
import SQLException from '../../java/sql/SQLException';
import Class from '../../java/lang/Class';
export default class BatchUpdateException extends SQLException {
    public static class: Class<BatchUpdateException>;
    public constructor();
    public constructor(param0: string, param1: string, param2: number[]);
    public constructor(param0: number[], param1: Throwable);
    public constructor(param0: string, param1: number[]);
    public constructor(param0: string, param1: string, param2: number, param3: number[]);
    public constructor(param0: Throwable);
    public constructor(param0: number[]);
    public constructor(param0: string, param1: number[], param2: Throwable);
    public constructor(param0: string, param1: string, param2: number[], param3: Throwable);
    public constructor(param0: string, param1: string, param2: number, param3: number[], param4: Throwable);
    public getUpdateCounts(): number[];
}
