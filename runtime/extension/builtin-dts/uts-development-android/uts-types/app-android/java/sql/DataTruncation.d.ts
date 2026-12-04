import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
import SQLWarning from '../../java/sql/SQLWarning';
export default class DataTruncation extends SQLWarning {
    public static class: Class<DataTruncation>;
    public constructor(param0: number, param1: boolean, param2: boolean, param3: number, param4: number, param5: Throwable);
    public constructor(param0: number, param1: boolean, param2: boolean, param3: number, param4: number);
    public getParameter(): boolean;
    public getTransferSize(): number;
    public getRead(): boolean;
    public getDataSize(): number;
    public getIndex(): number;
}
