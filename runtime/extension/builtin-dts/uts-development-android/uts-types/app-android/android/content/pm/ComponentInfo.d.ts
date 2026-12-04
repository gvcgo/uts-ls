import Class from '../../../java/lang/Class';
import Printer from '../../../android/util/Printer';
import ApplicationInfo from '../../../android/content/pm/ApplicationInfo';
import Parcel from '../../../android/os/Parcel';
import PackageItemInfo from '../../../android/content/pm/PackageItemInfo';
export default class ComponentInfo extends PackageItemInfo {
    public static class: Class<ComponentInfo>;
    public attributionTags: string[];
    public splitName: string;
    public processName: string;
    public applicationInfo: ApplicationInfo;
    public directBootAware: boolean;
    public enabled: boolean;
    public descriptionRes: number;
    public exported: boolean;
    protected constructor(param0: Parcel);
    public constructor();
    public constructor(param0: ComponentInfo);
    public getBannerResource(): number;
    protected dumpFront(param0: Printer, param1: string): void;
    public getLogoResource(): number;
    public isEnabled(): boolean;
    public getIconResource(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    protected dumpBack(param0: Printer, param1: string): void;
}
