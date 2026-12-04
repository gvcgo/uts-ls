import Element from '../../../android/renderscript/Element';
import Type from '../../../android/renderscript/Type';
import Allocation from '../../../android/renderscript/Allocation';
import Class from '../../../java/lang/Class';
import RenderScript from '../../../android/renderscript/RenderScript';
export default class FieldBase {
    public static class: Class<FieldBase>;
    protected mAllocation: Allocation;
    protected mElement: Element;
    protected constructor();
    public getAllocation(): Allocation;
    public getElement(): Element;
    public getType(): Type;
    protected init(param0: RenderScript, param1: number, param2: number): void;
    public updateAllocation(): void;
    protected init(param0: RenderScript, param1: number): void;
}
