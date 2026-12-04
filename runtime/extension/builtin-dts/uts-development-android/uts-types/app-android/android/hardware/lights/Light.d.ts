import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class Light implements Parcelable {
    public static class: Class<Light>;
    public static CREATOR: Creator<any>;
    public static LIGHT_TYPE_PLAYER_ID: number;
    public static LIGHT_TYPE_INPUT: number;
    public static LIGHT_CAPABILITY_RGB: number;
    public static LIGHT_CAPABILITY_BRIGHTNESS: number;
    public static LIGHT_TYPE_MICROPHONE: number;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public hasRgbControl(): boolean;
    public hasBrightnessControl(): boolean;
    public getName(): string;
    public describeContents(): number;
    public getOrdinal(): number;
    public getId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getType(): number;
    public hashCode(): number;
}
