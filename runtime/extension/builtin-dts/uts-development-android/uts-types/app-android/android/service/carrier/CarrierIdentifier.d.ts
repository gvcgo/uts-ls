import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class CarrierIdentifier implements Parcelable {
    public static class: Class<CarrierIdentifier>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number[], param1: string, param2: string);
    public constructor(param0: string, param1: string, param2: string, param3: string, param4: string, param5: string, param6: number, param7: number);
    public constructor(param0: string, param1: string, param2: string, param3: string, param4: string, param5: string);
    public toString(): string;
    public getMnc(): string;
    public equals(param0: Object): boolean;
    public getCarrierId(): number;
    public getSpn(): string;
    public describeContents(): number;
    public getMcc(): string;
    public getGid1(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getImsi(): string;
    public getGid2(): string;
    public getSpecificCarrierId(): number;
    public hashCode(): number;
}
