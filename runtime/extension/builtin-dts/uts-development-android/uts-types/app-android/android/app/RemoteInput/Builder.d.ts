import RemoteInput from '../../../android/app/RemoteInput';
import Bundle from '../../../android/os/Bundle';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: string);
    public setChoices(param0: CharSequence[]): Builder;
    public build(): RemoteInput;
    public setLabel(param0: CharSequence): Builder;
    public addExtras(param0: Bundle): Builder;
    public getExtras(): Bundle;
    public setEditChoicesBeforeSending(param0: number): Builder;
    public setAllowDataType(param0: string, param1: boolean): Builder;
    public setAllowFreeFormInput(param0: boolean): Builder;
}
