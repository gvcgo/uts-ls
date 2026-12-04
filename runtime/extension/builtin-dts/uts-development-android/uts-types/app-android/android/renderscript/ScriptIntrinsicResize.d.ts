import FieldID from '../../android/renderscript/Script/FieldID';
import Allocation from '../../android/renderscript/Allocation';
import KernelID from '../../android/renderscript/Script/KernelID';
import Class from '../../java/lang/Class';
import RenderScript from '../../android/renderscript/RenderScript';
import LaunchOptions from '../../android/renderscript/Script/LaunchOptions';
import ScriptIntrinsic from '../../android/renderscript/ScriptIntrinsic';
export default class ScriptIntrinsicResize extends ScriptIntrinsic {
    public static class: Class<ScriptIntrinsicResize>;
    public forEach_bicubic(param0: Allocation, param1: LaunchOptions): void;
    public getFieldID_Input(): FieldID;
    public setInput(param0: Allocation): void;
    public getKernelID_bicubic(): KernelID;
    public forEach_bicubic(param0: Allocation): void;
    public static create(param0: RenderScript): ScriptIntrinsicResize;
}
