import Builder from '../../../android/view/contentcapture/ContentCaptureContext/Builder';
import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import LocusId from '../../../android/content/LocusId';
import Parcel from '../../../android/os/Parcel';
export default class ContentCaptureContext implements Parcelable {
    public static class: Class<ContentCaptureContext>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public toString(): string;
    public getLocusId(): LocusId;
    public getExtras(): Bundle;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public static forLocusId(param0: string): ContentCaptureContext;
}
