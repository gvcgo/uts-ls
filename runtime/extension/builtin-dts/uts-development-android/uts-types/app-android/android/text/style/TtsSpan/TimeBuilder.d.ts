import Class from '../../../../java/lang/Class';
import SemioticClassBuilder from '../../../../android/text/style/TtsSpan/SemioticClassBuilder';
export default class TimeBuilder extends SemioticClassBuilder {
    public static class: Class<TimeBuilder>;
    public constructor(param0: number, param1: number);
    public constructor();
    public setMinutes(param0: number): TimeBuilder;
    public setHours(param0: number): TimeBuilder;
}
