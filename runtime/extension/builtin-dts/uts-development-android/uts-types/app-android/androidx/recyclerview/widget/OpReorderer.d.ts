import List from '../../../java/util/List';
import Callback from '../../../androidx/recyclerview/widget/OpReorderer/Callback';
import UpdateOp from '../../../androidx/recyclerview/widget/AdapterHelper/UpdateOp';
import Class from '../../../java/lang/Class';
export default class OpReorderer {
    public static class: Class<OpReorderer>;
    public mCallback: Callback;
    public constructor(param0: Callback);
    public swapMoveUpdate(param0: List<any>, param1: number, param2: UpdateOp, param3: number, param4: UpdateOp): void;
    public swapMoveRemove(param0: List<any>, param1: number, param2: UpdateOp, param3: number, param4: UpdateOp): void;
    public reorderOps(param0: List<any>): void;
}
