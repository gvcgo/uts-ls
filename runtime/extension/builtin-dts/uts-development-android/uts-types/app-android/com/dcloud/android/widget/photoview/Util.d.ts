import ImageView from '../../../../../android/widget/ImageView';
import { ScaleType } from '../../../../../android/widget/ImageView/ScaleType';
import Class from '../../../../../java/lang/Class';
export default class Util {
    public static class: Class<Util>;
    public constructor();
    public static getPointerIndex(param0: number): number;
    public static checkZoomLevels(param0: number, param1: number, param2: number): void;
    public static hasDrawable(param0: ImageView): boolean;
    public static isSupportedScaleType(param0: ScaleType): boolean;
}
