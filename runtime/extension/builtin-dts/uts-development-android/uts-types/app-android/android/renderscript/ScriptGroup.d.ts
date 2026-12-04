import BaseObj from '../../android/renderscript/BaseObj';
import Builder from '../../android/renderscript/ScriptGroup/Builder';
import KernelID from '../../android/renderscript/Script/KernelID';
import Closure from '../../android/renderscript/ScriptGroup/Closure';
import Allocation from '../../android/renderscript/Allocation';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Builder2 from '../../android/renderscript/ScriptGroup/Builder2';
import Future from '../../android/renderscript/ScriptGroup/Future';
import Binding from '../../android/renderscript/ScriptGroup/Binding';
import Input from '../../android/renderscript/ScriptGroup/Input';
export default class ScriptGroup extends BaseObj {
    public static class: Class<ScriptGroup>;
    static Binding: typeof Binding;
    static Input: typeof Input;
    static Builder2: typeof Builder2;
    static Closure: typeof Closure;
    static Builder: typeof Builder;
    static Future: typeof Future;
    public constructor();
    public execute(): void;
    public destroy(): void;
    public execute(param0: Object[]): Object[];
    public setInput(param0: KernelID, param1: Allocation): void;
    public setOutput(param0: KernelID, param1: Allocation): void;
}
