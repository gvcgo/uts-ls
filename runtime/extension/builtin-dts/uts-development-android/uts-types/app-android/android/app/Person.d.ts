import Parcelable from '../../android/os/Parcelable';
import CharSequence from '../../java/lang/CharSequence';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import Builder from '../../android/app/Person/Builder';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Icon from '../../android/graphics/drawable/Icon';
export default class Person implements Parcelable {
    public static class: Class<Person>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public getKey(): string;
    public equals(param0: Object): boolean;
    public getUri(): string;
    public getIcon(): Icon;
    public describeContents(): number;
    public toBuilder(): Builder;
    public isImportant(): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getName(): CharSequence;
    public isBot(): boolean;
    public hashCode(): number;
}
