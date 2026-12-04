import Context from '../../../android/content/Context';
import Parcelable from '../../../android/os/Parcelable';
import Executor from '../../../java/util/concurrent/Executor';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Consumer from '../../../java/util/function/Consumer';
import Object from '../../../java/lang/Object';
import InlineSuggestionInfo from '../../../android/view/inputmethod/InlineSuggestionInfo';
import Class from '../../../java/lang/Class';
import Size from '../../../android/util/Size';
export default class InlineSuggestion implements Parcelable {
    public static class: Class<InlineSuggestion>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public inflate(param0: Context, param1: Size, param2: Executor, param3: Consumer<any>): void;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getInfo(): InlineSuggestionInfo;
    public describeContents(): number;
    public hashCode(): number;
}
