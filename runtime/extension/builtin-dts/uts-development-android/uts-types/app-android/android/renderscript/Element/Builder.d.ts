import Element from '../../../android/renderscript/Element';
import Class from '../../../java/lang/Class';
import RenderScript from '../../../android/renderscript/RenderScript';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: RenderScript);
    public add(param0: Element, param1: string): Builder;
    public add(param0: Element, param1: string, param2: number): Builder;
    public create(): Element;
}
