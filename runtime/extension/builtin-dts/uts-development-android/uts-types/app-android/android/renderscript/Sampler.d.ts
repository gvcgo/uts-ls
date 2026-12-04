import BaseObj from '../../android/renderscript/BaseObj';
import { Value } from '../../android/renderscript/Sampler/Value';
import Class from '../../java/lang/Class';
import RenderScript from '../../android/renderscript/RenderScript';
import Builder from '../../android/renderscript/Sampler/Builder';
export default class Sampler extends BaseObj {
    public static class: Class<Sampler>;
    static Builder: typeof Builder;
    static Value: typeof Value;
    public constructor();
    public getAnisotropy(): number;
    public getMinification(): Value;
    public getWrapS(): Value;
    public getWrapT(): Value;
    public getMagnification(): Value;
    public static CLAMP_NEAREST(param0: RenderScript): Sampler;
    public static WRAP_LINEAR(param0: RenderScript): Sampler;
    public static MIRRORED_REPEAT_LINEAR(param0: RenderScript): Sampler;
    public static MIRRORED_REPEAT_NEAREST(param0: RenderScript): Sampler;
    public static MIRRORED_REPEAT_LINEAR_MIP_LINEAR(param0: RenderScript): Sampler;
    public static CLAMP_LINEAR(param0: RenderScript): Sampler;
    public static CLAMP_LINEAR_MIP_LINEAR(param0: RenderScript): Sampler;
    public static WRAP_LINEAR_MIP_LINEAR(param0: RenderScript): Sampler;
    public static WRAP_NEAREST(param0: RenderScript): Sampler;
}
