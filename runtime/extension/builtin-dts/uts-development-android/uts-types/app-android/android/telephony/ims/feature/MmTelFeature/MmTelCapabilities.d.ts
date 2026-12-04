import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class MmTelCapabilities {
    public static class: Class<MmTelCapabilities>;
    public static CAPABILITY_TYPE_VOICE: number;
    public static CAPABILITY_TYPE_CALL_COMPOSER: number;
    public static CAPABILITY_TYPE_SMS: number;
    public static CAPABILITY_TYPE_VIDEO: number;
    public static CAPABILITY_TYPE_UT: number;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public isCapable(param0: number): boolean;
    public hashCode(): number;
}
