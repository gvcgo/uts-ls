import Class from '../../../../java/lang/Class';
import ControlAction from '../../../../android/service/controls/actions/ControlAction';
export default class CommandAction extends ControlAction {
    public static class: Class<CommandAction>;
    public constructor(param0: string);
    public constructor(param0: string, param1: string);
    public getActionType(): number;
}
