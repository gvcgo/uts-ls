import Rect from '../../../../android/graphics/Rect';
import Class from '../../../../java/lang/Class';
import Region from '../../../../android/graphics/Region';
export default class Insets {
    public static class: Class<Insets>;
    public touchableInsets: number;
    public contentInsets: Rect;
    public touchableRegion: Region;
    public static TOUCHABLE_INSETS_REGION: number;
    public static TOUCHABLE_INSETS_CONTENT: number;
    public static TOUCHABLE_INSETS_FRAME: number;
    public constructor();
}
