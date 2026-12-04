import ScriptGroup from '../../../android/renderscript/ScriptGroup';
import KernelID from '../../../android/renderscript/Script/KernelID';
import Closure from '../../../android/renderscript/ScriptGroup/Closure';
import RenderScript from '../../../android/renderscript/RenderScript';
import InvokeID from '../../../android/renderscript/Script/InvokeID';
import Type from '../../../android/renderscript/Type';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Future from '../../../android/renderscript/ScriptGroup/Future';
import Input from '../../../android/renderscript/ScriptGroup/Input';
export default class Builder2 {
    public static class: Class<Builder2>;
    public constructor(param0: RenderScript);
    public addInvoke(param0: InvokeID, param1: Object[]): Closure;
    public addKernel(param0: KernelID, param1: Type, param2: Object[]): Closure;
    public addInput(): Input;
    public create(param0: string, param1: Future[]): ScriptGroup;
}
