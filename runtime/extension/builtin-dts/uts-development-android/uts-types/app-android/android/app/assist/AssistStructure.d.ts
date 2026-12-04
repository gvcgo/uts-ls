import ViewNode from '../../../android/app/assist/AssistStructure/ViewNode';
import Parcelable from '../../../android/os/Parcelable';
import ComponentName from '../../../android/content/ComponentName';
import WindowNode from '../../../android/app/assist/AssistStructure/WindowNode';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class AssistStructure implements Parcelable {
    public static class: Class<AssistStructure>;
    public static CREATOR: Creator<any>;
    static WindowNode: typeof WindowNode;
    static ViewNode: typeof ViewNode;
    public constructor();
    public getWindowNodeCount(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getAcquisitionStartTime(): number;
    public isHomeActivity(): boolean;
    public getAcquisitionEndTime(): number;
    public getWindowNodeAt(param0: number): WindowNode;
    public getActivityComponent(): ComponentName;
    public describeContents(): number;
}
