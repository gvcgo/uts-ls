import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Builder from '../../../android/view/textclassifier/TextClassificationContext/Builder';
import Parcel from '../../../android/os/Parcel';
export default class TextClassificationContext implements Parcelable {
    public static class: Class<TextClassificationContext>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public toString(): string;
    public getWidgetType(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public getPackageName(): string;
    public getWidgetVersion(): string;
}
