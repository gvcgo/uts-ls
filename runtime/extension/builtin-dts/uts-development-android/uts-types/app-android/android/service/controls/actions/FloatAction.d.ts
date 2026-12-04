import Class from '../../../../java/lang/Class';
import ControlAction from '../../../../android/service/controls/actions/ControlAction';
export default class FloatAction extends ControlAction {
    public static class: Class<FloatAction>;
    public constructor(param0: string, param1: number);
    public constructor(param0: string, param1: number, param2: string);
    public getActionType(): number;
    public getNewValue(): number;
}
