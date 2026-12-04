import CharSequence from '../../java/lang/CharSequence';
import Locale from '../../java/util/Locale';
import Class from '../../java/lang/Class';
import Builder from '../../android/text/BidiFormatter/Builder';
import TextDirectionHeuristic from '../../android/text/TextDirectionHeuristic';
export default class BidiFormatter {
    public static class: Class<BidiFormatter>;
    static Builder: typeof Builder;
    public unicodeWrap(param0: string, param1: TextDirectionHeuristic): string;
    public unicodeWrap(param0: CharSequence, param1: TextDirectionHeuristic): CharSequence;
    public unicodeWrap(param0: CharSequence, param1: boolean): CharSequence;
    public unicodeWrap(param0: CharSequence): CharSequence;
    public isRtlContext(): boolean;
    public unicodeWrap(param0: string, param1: boolean): string;
    public unicodeWrap(param0: CharSequence, param1: TextDirectionHeuristic, param2: boolean): CharSequence;
    public isRtl(param0: CharSequence): boolean;
    public isRtl(param0: string): boolean;
    public unicodeWrap(param0: string): string;
    public getStereoReset(): boolean;
    public unicodeWrap(param0: string, param1: TextDirectionHeuristic, param2: boolean): string;
    public static getInstance(param0: boolean): BidiFormatter;
    public static getInstance(param0: Locale): BidiFormatter;
    public static getInstance(): BidiFormatter;
}
