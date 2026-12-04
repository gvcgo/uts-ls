import BaseObj from '../../../android/renderscript/BaseObj';
import FieldID from '../../../android/renderscript/Script/FieldID';
import Class from '../../../java/lang/Class';
import Future from '../../../android/renderscript/ScriptGroup/Future';
export default class Closure extends BaseObj {
    public static class: Class<Closure>;
    public constructor();
    protected finalize(): void;
    public getReturn(): Future;
    public destroy(): void;
    public getGlobal(param0: FieldID): Future;
}
