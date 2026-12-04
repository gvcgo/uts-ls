import { BlendMode } from '../../android/graphics/BlendMode';
import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import Canvas from '../../android/graphics/Canvas';
import Class from '../../java/lang/Class';
export default class EdgeEffect {
    public static class: Class<EdgeEffect>;
    public static DEFAULT_BLEND_MODE: BlendMode;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public onRelease(): void;
    public getColor(): number;
    public setBlendMode(param0: BlendMode): void;
    public onPull(param0: number, param1: number): void;
    public getBlendMode(): BlendMode;
    public onPull(param0: number): void;
    public finish(): void;
    public onAbsorb(param0: number): void;
    public draw(param0: Canvas): boolean;
    public getMaxHeight(): number;
    public setSize(param0: number, param1: number): void;
    public setColor(param0: number): void;
    public isFinished(): boolean;
    public getDistance(): number;
    public onPullDistance(param0: number, param1: number): number;
}
