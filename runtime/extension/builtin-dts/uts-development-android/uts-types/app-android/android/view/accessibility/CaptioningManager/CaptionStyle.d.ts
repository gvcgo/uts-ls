import Typeface from '../../../../android/graphics/Typeface';
import Class from '../../../../java/lang/Class';
export default class CaptionStyle {
    public static class: Class<CaptionStyle>;
    public foregroundColor: number;
    public backgroundColor: number;
    public edgeType: number;
    public windowColor: number;
    public edgeColor: number;
    public static EDGE_TYPE_DROP_SHADOW: number;
    public static EDGE_TYPE_UNSPECIFIED: number;
    public static EDGE_TYPE_DEPRESSED: number;
    public static EDGE_TYPE_RAISED: number;
    public static EDGE_TYPE_NONE: number;
    public static EDGE_TYPE_OUTLINE: number;
    public hasWindowColor(): boolean;
    public hasForegroundColor(): boolean;
    public hasBackgroundColor(): boolean;
    public hasEdgeColor(): boolean;
    public hasEdgeType(): boolean;
    public getTypeface(): Typeface;
}
