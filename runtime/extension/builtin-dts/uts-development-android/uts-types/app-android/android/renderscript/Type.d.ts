import Element from '../../android/renderscript/Element';
import { CubemapFace } from '../../android/renderscript/Type/CubemapFace';
import BaseObj from '../../android/renderscript/BaseObj';
import Builder from '../../android/renderscript/Type/Builder';
import Class from '../../java/lang/Class';
import RenderScript from '../../android/renderscript/RenderScript';
export default class Type extends BaseObj {
    public static class: Class<Type>;
    static Builder: typeof Builder;
    static CubemapFace: typeof CubemapFace;
    public constructor();
    public getY(): number;
    public getYuv(): number;
    public getElement(): Element;
    public hasFaces(): boolean;
    public getX(): number;
    public getZ(): number;
    public hasMipmaps(): boolean;
    public getCount(): number;
    public static createXY(param0: RenderScript, param1: Element, param2: number, param3: number): Type;
    public static createX(param0: RenderScript, param1: Element, param2: number): Type;
    public static createXYZ(param0: RenderScript, param1: Element, param2: number, param3: number, param4: number): Type;
}
