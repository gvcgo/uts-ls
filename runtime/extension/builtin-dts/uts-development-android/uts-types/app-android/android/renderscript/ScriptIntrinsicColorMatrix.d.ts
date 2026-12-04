import Element from '../../android/renderscript/Element';
import KernelID from '../../android/renderscript/Script/KernelID';
import FieldPacker from '../../android/renderscript/FieldPacker';
import RenderScript from '../../android/renderscript/RenderScript';
import ScriptIntrinsic from '../../android/renderscript/ScriptIntrinsic';
import Float4 from '../../android/renderscript/Float4';
import Matrix4f from '../../android/renderscript/Matrix4f';
import Allocation from '../../android/renderscript/Allocation';
import Matrix3f from '../../android/renderscript/Matrix3f';
import Class from '../../java/lang/Class';
import LaunchOptions from '../../android/renderscript/Script/LaunchOptions';
export default class ScriptIntrinsicColorMatrix extends ScriptIntrinsic {
    public static class: Class<ScriptIntrinsicColorMatrix>;
    protected forEach(param0: number, param1: Allocation, param2: Allocation, param3: FieldPacker, param4: LaunchOptions): void;
    protected forEach(param0: number, param1: Allocation, param2: Allocation, param3: FieldPacker): void;
    public setGreyscale(): void;
    public setColorMatrix(param0: Matrix4f): void;
    public setAdd(param0: number, param1: number, param2: number, param3: number): void;
    protected forEach(param0: number, param1: Allocation[], param2: Allocation, param3: FieldPacker, param4: LaunchOptions): void;
    protected forEach(param0: number, param1: Allocation[], param2: Allocation, param3: FieldPacker): void;
    public setAdd(param0: Float4): void;
    public setYUVtoRGB(): void;
    public getKernelID(): KernelID;
    public setColorMatrix(param0: Matrix3f): void;
    public setRGBtoYUV(): void;
    public static create(param0: RenderScript, param1: Element): ScriptIntrinsicColorMatrix;
    public static create(param0: RenderScript): ScriptIntrinsicColorMatrix;
}
