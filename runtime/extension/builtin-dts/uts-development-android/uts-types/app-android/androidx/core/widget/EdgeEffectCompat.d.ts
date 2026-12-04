import Context from '../../../android/content/Context';
import EdgeEffect from '../../../android/widget/EdgeEffect';
import Canvas from '../../../android/graphics/Canvas';
import Class from '../../../java/lang/Class';
export default class EdgeEffectCompat {
    public static class: Class<EdgeEffectCompat>;
    public constructor(param0: Context);
    public onAbsorb(param0: number): boolean;
    public setSize(param0: number, param1: number): void;
    public onPull(param0: number, param1: number): boolean;
    public onPull(param0: number): boolean;
    public onRelease(): boolean;
    public isFinished(): boolean;
    public finish(): void;
    public draw(param0: Canvas): boolean;
    public static onPull(param0: EdgeEffect, param1: number, param2: number): void;
}
