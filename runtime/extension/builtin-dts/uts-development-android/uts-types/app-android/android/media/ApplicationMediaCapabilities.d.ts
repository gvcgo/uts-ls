import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import Builder from '../../android/media/ApplicationMediaCapabilities/Builder';
import List from '../../java/util/List';
import Class from '../../java/lang/Class';
import XmlPullParser from '../../org/xmlpull/v1/XmlPullParser';
export default class ApplicationMediaCapabilities implements Parcelable {
    public static class: Class<ApplicationMediaCapabilities>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public isVideoMimeTypeSupported(param0: string): boolean;
    public toString(): string;
    public isFormatSpecified(param0: string): boolean;
    public getUnsupportedVideoMimeTypes(): List<any>;
    public describeContents(): number;
    public getSupportedHdrTypes(): List<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSupportedVideoMimeTypes(): List<any>;
    public isHdrTypeSupported(param0: string): boolean;
    public getUnsupportedHdrTypes(): List<any>;
    public static createFromXml(param0: XmlPullParser): ApplicationMediaCapabilities;
}
