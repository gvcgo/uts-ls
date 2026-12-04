import Class from '../../../java/lang/Class';
import ColorSpace from '../../../android/graphics/ColorSpace';
import { RenderIntent } from '../../../android/graphics/ColorSpace/RenderIntent';
export default class Connector {
    public static class: Class<Connector>;
    public constructor();
    public getSource(): ColorSpace;
    public getRenderIntent(): RenderIntent;
    public getDestination(): ColorSpace;
    public transform(param0: number, param1: number, param2: number): number[];
    public transform(param0: number[]): number[];
}
