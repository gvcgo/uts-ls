import Element from '../../android/renderscript/Element';
import Allocation from '../../android/renderscript/Allocation';
import KernelID from '../../android/renderscript/Script/KernelID';
import FieldPacker from '../../android/renderscript/FieldPacker';
import Class from '../../java/lang/Class';
import LaunchOptions from '../../android/renderscript/Script/LaunchOptions';
import RenderScript from '../../android/renderscript/RenderScript';
import ScriptIntrinsic from '../../android/renderscript/ScriptIntrinsic';
export default class ScriptIntrinsic3DLUT extends ScriptIntrinsic {
    public static class: Class<ScriptIntrinsic3DLUT>;
    protected forEach(param0: number, param1: Allocation, param2: Allocation, param3: FieldPacker, param4: LaunchOptions): void;
    public getKernelID(): KernelID;
    protected forEach(param0: number, param1: Allocation, param2: Allocation, param3: FieldPacker): void;
    protected forEach(param0: number, param1: Allocation[], param2: Allocation, param3: FieldPacker, param4: LaunchOptions): void;
    public setLUT(param0: Allocation): void;
    protected forEach(param0: number, param1: Allocation[], param2: Allocation, param3: FieldPacker): void;
    public static create(param0: RenderScript, param1: Element): ScriptIntrinsic3DLUT;
}
