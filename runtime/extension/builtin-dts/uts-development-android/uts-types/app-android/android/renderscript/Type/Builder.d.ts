import Element from '../../../android/renderscript/Element';
import Type from '../../../android/renderscript/Type';
import Class from '../../../java/lang/Class';
import RenderScript from '../../../android/renderscript/RenderScript';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: RenderScript, param1: Element);
    public setYuvFormat(param0: number): Builder;
    public setX(param0: number): Builder;
    public setY(param0: number): Builder;
    public setZ(param0: number): Builder;
    public setMipmaps(param0: boolean): Builder;
    public setFaces(param0: boolean): Builder;
    public create(): Type;
}
