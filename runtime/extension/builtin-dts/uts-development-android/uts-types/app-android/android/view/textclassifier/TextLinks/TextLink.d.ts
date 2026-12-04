import Bundle from '../../../../android/os/Bundle';
import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class TextLink implements Parcelable {
    public static class: Class<TextLink>;
    public static CREATOR: Creator<any>;
    public getConfidenceScore(param0: string): number;
    public toString(): string;
    public getEntityCount(): number;
    public getEntity(param0: number): string;
    public getExtras(): Bundle;
    public getStart(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getEnd(): number;
    public describeContents(): number;
}
