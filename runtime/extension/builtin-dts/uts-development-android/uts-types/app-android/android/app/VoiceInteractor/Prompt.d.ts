import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class Prompt implements Parcelable {
    public static class: Class<Prompt>;
    public static CREATOR: Creator<any>;
    public constructor(param0: CharSequence[], param1: CharSequence);
    public constructor(param0: CharSequence);
    public toString(): string;
    public countVoicePrompts(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getVoicePromptAt(param0: number): CharSequence;
    public getVisualPrompt(): CharSequence;
    public describeContents(): number;
}
