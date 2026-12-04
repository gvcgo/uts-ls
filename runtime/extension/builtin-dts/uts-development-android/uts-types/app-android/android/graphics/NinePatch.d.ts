import RectF from '../../android/graphics/RectF';
import Rect from '../../android/graphics/Rect';
import Region from '../../android/graphics/Region';
import Bitmap from '../../android/graphics/Bitmap';
import Paint from '../../android/graphics/Paint';
import Canvas from '../../android/graphics/Canvas';
import Class from '../../java/lang/Class';
export default class NinePatch {
    public static class: Class<NinePatch>;
    public constructor(param0: Bitmap, param1: number[], param2: string);
    public constructor(param0: Bitmap, param1: number[]);
    public setPaint(param0: Paint): void;
    public draw(param0: Canvas, param1: RectF): void;
    public getWidth(): number;
    public getName(): string;
    public getPaint(): Paint;
    public draw(param0: Canvas, param1: Rect): void;
    public draw(param0: Canvas, param1: Rect, param2: Paint): void;
    protected finalize(): void;
    public getBitmap(): Bitmap;
    public getHeight(): number;
    public hasAlpha(): boolean;
    public getDensity(): number;
    public getTransparentRegion(param0: Rect): Region;
    public static isNinePatchChunk(param0: number[]): boolean;
}
