import Class from '../../java/lang/Class';
import StrokeDescription from '../../android/accessibilityservice/GestureDescription/StrokeDescription';
import Builder from '../../android/accessibilityservice/GestureDescription/Builder';
export default class GestureDescription {
    public static class: Class<GestureDescription>;
    static StrokeDescription: typeof StrokeDescription;
    static Builder: typeof Builder;
    public getDisplayId(): number;
    public getStrokeCount(): number;
    public getStroke(param0: number): StrokeDescription;
    public static getMaxGestureDuration(): number;
    public static getMaxStrokeCount(): number;
}
