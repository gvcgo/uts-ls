import ScriptGroup from '../../../android/renderscript/ScriptGroup';
import Type from '../../../android/renderscript/Type';
import FieldID from '../../../android/renderscript/Script/FieldID';
import KernelID from '../../../android/renderscript/Script/KernelID';
import Class from '../../../java/lang/Class';
import RenderScript from '../../../android/renderscript/RenderScript';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: RenderScript);
    public addKernel(param0: KernelID): Builder;
    public create(): ScriptGroup;
    public addConnection(param0: Type, param1: KernelID, param2: KernelID): Builder;
    public addConnection(param0: Type, param1: KernelID, param2: FieldID): Builder;
}
