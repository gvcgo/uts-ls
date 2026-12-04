import LuminanceSource from '../../../com/dcloud/zxing2/LuminanceSource';
import Class from '../../../java/lang/Class';
export default class PlanarYUVLuminanceSource extends LuminanceSource {
    public static class: Class<PlanarYUVLuminanceSource>;
    public constructor(param0: number[], param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: boolean);
    public renderThumbnail(): number[];
    public getThumbnailWidth(): number;
    public crop(param0: number, param1: number, param2: number, param3: number): LuminanceSource;
    public getRow(param0: number, param1: number[]): number[];
    public getMatrix(): number[];
    public isCropSupported(): boolean;
    public getThumbnailHeight(): number;
}
