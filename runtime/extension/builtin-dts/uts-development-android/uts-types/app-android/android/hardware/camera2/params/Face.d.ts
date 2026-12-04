import Rect from '../../../../android/graphics/Rect';
import Point from '../../../../android/graphics/Point';
import Class from '../../../../java/lang/Class';
export default class Face {
    public static class: Class<Face>;
    public static SCORE_MAX: number;
    public static SCORE_MIN: number;
    public static ID_UNSUPPORTED: number;
    public constructor();
    public toString(): string;
    public getId(): number;
    public getScore(): number;
    public getBounds(): Rect;
    public getLeftEyePosition(): Point;
    public getMouthPosition(): Point;
    public getRightEyePosition(): Point;
}
