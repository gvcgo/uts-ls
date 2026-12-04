import FeatureInfo from '../../../android/content/pm/FeatureInfo';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class FeatureGroupInfo implements Parcelable {
    public static class: Class<FeatureGroupInfo>;
    public features: FeatureInfo[];
    public static CREATOR: Creator<any>;
    public constructor();
    public constructor(param0: FeatureGroupInfo);
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
