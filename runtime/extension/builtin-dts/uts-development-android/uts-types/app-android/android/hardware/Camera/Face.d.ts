import Rect from '../../../android/graphics/Rect';
import Point from '../../../android/graphics/Point';
import Class from '../../../java/lang/Class';
export default class Face {
    public static class: Class<Face>;
    public mouth: Point;
    public rightEye: Point;
    public score: number;
    public id: number;
    public leftEye: Point;
    public rect: Rect;
    public constructor();
}
