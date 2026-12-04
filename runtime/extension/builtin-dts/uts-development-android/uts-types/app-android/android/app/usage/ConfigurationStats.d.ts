import Parcelable from '../../../android/os/Parcelable';
import Configuration from '../../../android/content/res/Configuration';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ConfigurationStats implements Parcelable {
    public static class: Class<ConfigurationStats>;
    public static CREATOR: Creator<any>;
    public constructor(param0: ConfigurationStats);
    public getConfiguration(): Configuration;
    public getTotalTimeActive(): number;
    public getLastTimeActive(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getActivationCount(): number;
    public getLastTimeStamp(): number;
    public getFirstTimeStamp(): number;
    public describeContents(): number;
}
