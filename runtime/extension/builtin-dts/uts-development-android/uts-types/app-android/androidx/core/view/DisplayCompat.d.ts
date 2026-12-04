import Context from '../../../android/content/Context';
import ModeCompat from '../../../androidx/core/view/DisplayCompat/ModeCompat';
import Display from '../../../android/view/Display';
import Point from '../../../android/graphics/Point';
import Class from '../../../java/lang/Class';
export default class DisplayCompat {
    public static class: Class<DisplayCompat>;
    static ModeCompat: typeof ModeCompat;
    public static getMode(param0: Context, param1: Display): ModeCompat;
    public static getSupportedModes(param0: Context, param1: Display): ModeCompat[];
    public static getCurrentDisplaySizeFromWorkarounds(param0: Context, param1: Display): Point;
    public static isCurrentModeTheLargestMode(param0: Display): boolean;
}
