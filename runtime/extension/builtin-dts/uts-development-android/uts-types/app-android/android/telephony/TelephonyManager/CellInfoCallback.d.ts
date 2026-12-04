import Throwable from '../../../java/lang/Throwable';
import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default class CellInfoCallback {
    public static class: Class<CellInfoCallback>;
    public static ERROR_MODEM_ERROR: number;
    public static ERROR_TIMEOUT: number;
    public constructor();
    public onCellInfo(param0: List<any>): void;
    public onError(param0: number, param1: Throwable): void;
}
