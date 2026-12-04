import List from '../../../java/util/List';
import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import InlineSuggestionsRequest from '../../../android/view/inputmethod/InlineSuggestionsRequest';
export default class FillRequest implements Parcelable {
    public static class: Class<FillRequest>;
    public static FLAG_COMPATIBILITY_MODE_REQUEST: number;
    public static CREATOR: Creator<any>;
    public static FLAG_MANUAL_REQUEST: number;
    public constructor();
    public getFillContexts(): List<any>;
    public toString(): string;
    public getFlags(): number;
    public getInlineSuggestionsRequest(): InlineSuggestionsRequest;
    public getId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getClientState(): Bundle;
    public describeContents(): number;
}
