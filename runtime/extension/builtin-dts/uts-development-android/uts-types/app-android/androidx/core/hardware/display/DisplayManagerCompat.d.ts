import Context from '../../../../android/content/Context';
import Display from '../../../../android/view/Display';
import Class from '../../../../java/lang/Class';
import WeakHashMap from '../../../../java/util/WeakHashMap';
export default class DisplayManagerCompat {
    public static class: Class<DisplayManagerCompat>;
    public static DISPLAY_CATEGORY_PRESENTATION: string;
    public getDisplays(): Display[];
    public getDisplays(param0: string): Display[];
    public getDisplay(param0: number): Display;
    public static getInstance(param0: Context): DisplayManagerCompat;
}
