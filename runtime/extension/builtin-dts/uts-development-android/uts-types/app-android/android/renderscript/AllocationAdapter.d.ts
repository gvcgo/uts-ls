import { CubemapFace } from '../../android/renderscript/Type/CubemapFace';
import Type from '../../android/renderscript/Type';
import Allocation from '../../android/renderscript/Allocation';
import { MipmapControl } from '../../android/renderscript/Allocation/MipmapControl';
import Class from '../../java/lang/Class';
import RenderScript from '../../android/renderscript/RenderScript';
export default class AllocationAdapter extends Allocation {
    public static class: Class<AllocationAdapter>;
    public constructor();
    public setY(param0: number): void;
    public setFace(param0: CubemapFace): void;
    public setLOD(param0: number): void;
    public setX(param0: number): void;
    public setZ(param0: number): void;
    public resize(param0: number): void;
    public static createTyped(param0: RenderScript, param1: Type): Allocation;
    public static create2D(param0: RenderScript, param1: Allocation): AllocationAdapter;
    public static createTyped(param0: RenderScript, param1: Type, param2: MipmapControl, param3: number): Allocation;
    public static createTyped(param0: RenderScript, param1: Type, param2: number): Allocation;
    public static create1D(param0: RenderScript, param1: Allocation): AllocationAdapter;
}
