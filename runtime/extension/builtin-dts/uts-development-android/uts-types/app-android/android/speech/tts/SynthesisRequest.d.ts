import Bundle from '../../../android/os/Bundle';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
export default class SynthesisRequest {
    public static class: Class<SynthesisRequest>;
    public constructor(param0: string, param1: Bundle);
    public constructor(param0: CharSequence, param1: Bundle);
    public getText(): string;
    public getCountry(): string;
    public getParams(): Bundle;
    public getCallerUid(): number;
    public getSpeechRate(): number;
    public getLanguage(): string;
    public getVoiceName(): string;
    public getVariant(): string;
    public getCharSequenceText(): CharSequence;
    public getPitch(): number;
}
