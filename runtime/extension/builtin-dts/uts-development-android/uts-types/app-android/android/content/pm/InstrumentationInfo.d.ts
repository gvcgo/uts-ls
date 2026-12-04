import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import PackageItemInfo from '../../../android/content/pm/PackageItemInfo';
export default class InstrumentationInfo extends PackageItemInfo implements Parcelable {
    public static class: Class<InstrumentationInfo>;
    public dataDir: string;
    public targetProcesses: string;
    public splitPublicSourceDirs: string[];
    public splitNames: string[];
    public sourceDir: string;
    public handleProfiling: boolean;
    public splitSourceDirs: string[];
    public functionalTest: boolean;
    public targetPackage: string;
    public publicSourceDir: string;
    public static CREATOR: Creator<any>;
    public constructor();
    public constructor(param0: InstrumentationInfo);
    public toString(): string;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
