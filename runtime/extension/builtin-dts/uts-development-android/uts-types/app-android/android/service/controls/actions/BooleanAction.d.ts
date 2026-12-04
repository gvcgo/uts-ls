import Class from '../../../../java/lang/Class';
import ControlAction from '../../../../android/service/controls/actions/ControlAction';
export default class BooleanAction extends ControlAction {
    public static class: Class<BooleanAction>;
    public constructor(param0: string, param1: boolean);
    public constructor(param0: string, param1: boolean, param2: string);
    public getActionType(): number;
    public getNewState(): boolean;
}
