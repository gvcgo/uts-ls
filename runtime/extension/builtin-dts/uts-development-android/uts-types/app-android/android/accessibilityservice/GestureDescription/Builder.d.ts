import GestureDescription from '../../../android/accessibilityservice/GestureDescription';
import Class from '../../../java/lang/Class';
import StrokeDescription from '../../../android/accessibilityservice/GestureDescription/StrokeDescription';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setDisplayId(param0: number): Builder;
    public build(): GestureDescription;
    public addStroke(param0: StrokeDescription): Builder;
}
