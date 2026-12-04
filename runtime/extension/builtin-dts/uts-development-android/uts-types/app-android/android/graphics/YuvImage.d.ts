import OutputStream from '../../java/io/OutputStream';
import Rect from '../../android/graphics/Rect';
import Class from '../../java/lang/Class';
export default class YuvImage {
    public static class: Class<YuvImage>;
    public constructor(param0: number[], param1: number, param2: number, param3: number, param4: number[]);
    public getYuvFormat(): number;
    public compressToJpeg(param0: Rect, param1: number, param2: OutputStream): boolean;
    public getStrides(): number[];
    public getWidth(): number;
    public getYuvData(): number[];
    public getHeight(): number;
}
