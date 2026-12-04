import { Value } from '../../../android/renderscript/Sampler/Value';
import Sampler from '../../../android/renderscript/Sampler';
import Class from '../../../java/lang/Class';
import RenderScript from '../../../android/renderscript/RenderScript';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: RenderScript);
    public setWrapT(param0: Value): void;
    public setAnisotropy(param0: number): void;
    public create(): Sampler;
    public setMagnification(param0: Value): void;
    public setWrapS(param0: Value): void;
    public setMinification(param0: Value): void;
}
