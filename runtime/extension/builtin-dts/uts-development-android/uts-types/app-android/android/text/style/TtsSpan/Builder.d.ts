import TtsSpan from '../../../../android/text/style/TtsSpan';
import Class from '../../../../java/lang/Class';
export default class Builder<C> {
    public static class: Class<Builder<any>>;
    public constructor(param0: string);
    public build(): TtsSpan;
    public setIntArgument(param0: string, param1: number): Builder<any>;
    public setStringArgument(param0: string, param1: string): Builder<any>;
    public setLongArgument(param0: string, param1: number): Builder<any>;
}
