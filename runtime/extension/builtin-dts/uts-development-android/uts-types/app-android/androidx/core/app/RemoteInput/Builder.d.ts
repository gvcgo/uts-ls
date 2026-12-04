import RemoteInput from '../../../../androidx/core/app/RemoteInput';
import Bundle from '../../../../android/os/Bundle';
import CharSequence from '../../../../java/lang/CharSequence';
import Set from '../../../../java/util/Set';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public setLabel(param0: CharSequence): Builder;
    public getExtras(): Bundle;
    public setChoices(param0: CharSequence[]): Builder;
    public build(): RemoteInput;
    public setAllowFreeFormInput(param0: boolean): Builder;
    public addExtras(param0: Bundle): Builder;
    public setEditChoicesBeforeSending(param0: number): Builder;
    public setAllowDataType(param0: string, param1: boolean): Builder;
}
