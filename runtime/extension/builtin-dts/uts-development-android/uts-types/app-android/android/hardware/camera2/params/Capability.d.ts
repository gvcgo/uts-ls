import Range from '../../../../android/util/Range';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import Size from '../../../../android/util/Size';
export default class Capability {
    public static class: Class<Capability>;
    public constructor();
    public toString(): string;
    public getMode(): number;
    public equals(param0: Object): boolean;
    public getMaxStreamingSize(): Size;
    public getZoomRatioRange(): Range<any>;
    public hashCode(): number;
}
