import Parcelable from '../../../../android/os/Parcelable';
import Collection from '../../../../java/util/Collection';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Builder from '../../../../android/view/textclassifier/TextClassifier/EntityConfig/Builder';
import Parcel from '../../../../android/os/Parcel';
export default class EntityConfig implements Parcelable {
    public static class: Class<EntityConfig>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public resolveEntityListModifications(param0: Collection<any>): Collection<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public shouldIncludeTypesFromTextClassifier(): boolean;
    public getHints(): Collection<any>;
    public describeContents(): number;
    public static create(param0: Collection<any>, param1: Collection<any>, param2: Collection<any>): EntityConfig;
    public static createWithHints(param0: Collection<any>): EntityConfig;
    public static createWithExplicitEntityList(param0: Collection<any>): EntityConfig;
}
