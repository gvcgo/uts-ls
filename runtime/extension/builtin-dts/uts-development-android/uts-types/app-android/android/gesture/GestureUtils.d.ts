import GestureStroke from '../../android/gesture/GestureStroke';
import OrientedBoundingBox from '../../android/gesture/OrientedBoundingBox';
import Class from '../../java/lang/Class';
import Gesture from '../../android/gesture/Gesture';
import ArrayList from '../../java/util/ArrayList';
export default class GestureUtils {
    public static class: Class<GestureUtils>;
    public static spatialSampling(param0: Gesture, param1: number): number[];
    public static spatialSampling(param0: Gesture, param1: number, param2: boolean): number[];
    public static temporalSampling(param0: GestureStroke, param1: number): number[];
    public static computeOrientedBoundingBox(param0: ArrayList<any>): OrientedBoundingBox;
    public static computeOrientedBoundingBox(param0: number[]): OrientedBoundingBox;
}
