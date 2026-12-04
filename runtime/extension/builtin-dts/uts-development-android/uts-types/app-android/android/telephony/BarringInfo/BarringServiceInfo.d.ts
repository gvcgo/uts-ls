import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class BarringServiceInfo implements Parcelable {
    public static class: Class<BarringServiceInfo>;
    public static CREATOR: Creator<any>;
    public static BARRING_TYPE_UNKNOWN: number;
    public static BARRING_TYPE_NONE: number;
    public static BARRING_TYPE_UNCONDITIONAL: number;
    public static BARRING_TYPE_CONDITIONAL: number;
    public constructor();
    public equals(param0: Object): boolean;
    public isBarred(): boolean;
    public getConditionalBarringTimeSeconds(): number;
    public getConditionalBarringFactor(): number;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getBarringType(): number;
    public isConditionallyBarred(): boolean;
    public hashCode(): number;
}
