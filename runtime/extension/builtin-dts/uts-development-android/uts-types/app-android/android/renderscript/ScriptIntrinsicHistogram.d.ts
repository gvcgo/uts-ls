import Element from '../../android/renderscript/Element';
import KernelID from '../../android/renderscript/Script/KernelID';
import FieldPacker from '../../android/renderscript/FieldPacker';
import RenderScript from '../../android/renderscript/RenderScript';
import ScriptIntrinsic from '../../android/renderscript/ScriptIntrinsic';
import FieldID from '../../android/renderscript/Script/FieldID';
import Allocation from '../../android/renderscript/Allocation';
import Class from '../../java/lang/Class';
import LaunchOptions from '../../android/renderscript/Script/LaunchOptions';
export default class ScriptIntrinsicHistogram extends ScriptIntrinsic {
    public static class: Class<ScriptIntrinsicHistogram>;
    public forEach_Dot(param0: Allocation): void;
    public forEach_Dot(param0: Allocation, param1: LaunchOptions): void;
    protected forEach(param0: number, param1: Allocation, param2: Allocation, param3: FieldPacker, param4: LaunchOptions): void;
    public getFieldID_Input(): FieldID;
    public setDotCoefficients(param0: number, param1: number, param2: number, param3: number): void;
    protected forEach(param0: number, param1: Allocation, param2: Allocation, param3: FieldPacker): void;
    protected forEach(param0: number, param1: Allocation[], param2: Allocation, param3: FieldPacker, param4: LaunchOptions): void;
    public setOutput(param0: Allocation): void;
    public getKernelID_Separate(): KernelID;
    protected forEach(param0: number, param1: Allocation[], param2: Allocation, param3: FieldPacker): void;
    public static create(param0: RenderScript, param1: Element): ScriptIntrinsicHistogram;
}
