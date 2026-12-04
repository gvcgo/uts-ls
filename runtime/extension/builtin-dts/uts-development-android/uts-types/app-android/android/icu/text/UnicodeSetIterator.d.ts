import UnicodeSet from '../../../android/icu/text/UnicodeSet';
import Class from '../../../java/lang/Class';
export default class UnicodeSetIterator {
    public static class: Class<UnicodeSetIterator>;
    public codepoint: number;
    public codepointEnd: number;
    public string: string;
    public static IS_STRING: number;
    public constructor();
    public constructor(param0: UnicodeSet);
    public nextRange(): boolean;
    public reset(param0: UnicodeSet): void;
    public reset(): void;
    public next(): boolean;
    public getString(): string;
}
