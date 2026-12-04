import Rect from '../../android/graphics/Rect';
import Path from '../../android/graphics/Path';
import Class from '../../java/lang/Class';
export default class Outline {
    public static class: Class<Outline>;
    public constructor();
    public constructor(param0: Outline);
    public setRect(param0: Rect): void;
    public setOval(param0: Rect): void;
    public canClip(): boolean;
    public isEmpty(): boolean;
    public setAlpha(param0: number): void;
    public set(param0: Outline): void;
    public offset(param0: number, param1: number): void;
    public setConvexPath(param0: Path): void;
    public setRect(param0: number, param1: number, param2: number, param3: number): void;
    public getRect(param0: Rect): boolean;
    public getRadius(): number;
    public setEmpty(): void;
    public getAlpha(): number;
    public setOval(param0: number, param1: number, param2: number, param3: number): void;
    public setPath(param0: Path): void;
    public setRoundRect(param0: number, param1: number, param2: number, param3: number, param4: number): void;
    public setRoundRect(param0: Rect, param1: number): void;
}
