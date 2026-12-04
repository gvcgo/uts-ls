import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class SphericalCorrections implements Parcelable {
    public static class: Class<SphericalCorrections>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number[][], param1: number[][]);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getDeltaTheta(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCorrectionsArray(): number[][];
    public getDeltaPhi(): number;
    public describeContents(): number;
    public getCorrectionUncertaintiesArray(): number[][];
    public hashCode(): number;
}
