import UnicodeSet from '../../../android/icu/text/UnicodeSet';
import { SpanCondition } from '../../../android/icu/text/UnicodeSet/SpanCondition';
import { CountMethod } from '../../../android/icu/text/UnicodeSetSpanner/CountMethod';
import CharSequence from '../../../java/lang/CharSequence';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import { TrimOption } from '../../../android/icu/text/UnicodeSetSpanner/TrimOption';
export default class UnicodeSetSpanner {
    public static class: Class<UnicodeSetSpanner>;
    static CountMethod: typeof CountMethod;
    static TrimOption: typeof TrimOption;
    public constructor(param0: UnicodeSet);
    public countIn(param0: CharSequence, param1: CountMethod): number;
    public getUnicodeSet(): UnicodeSet;
    public countIn(param0: CharSequence): number;
    public replaceFrom(param0: CharSequence, param1: CharSequence): string;
    public trim(param0: CharSequence, param1: TrimOption): CharSequence;
    public equals(param0: Object): boolean;
    public trim(param0: CharSequence): CharSequence;
    public countIn(param0: CharSequence, param1: CountMethod, param2: SpanCondition): number;
    public trim(param0: CharSequence, param1: TrimOption, param2: SpanCondition): CharSequence;
    public replaceFrom(param0: CharSequence, param1: CharSequence, param2: CountMethod, param3: SpanCondition): string;
    public deleteFrom(param0: CharSequence): string;
    public deleteFrom(param0: CharSequence, param1: SpanCondition): string;
    public replaceFrom(param0: CharSequence, param1: CharSequence, param2: CountMethod): string;
    public hashCode(): number;
}
