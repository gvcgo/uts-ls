import CharSequence from '../../../java/lang/CharSequence';
import TextDirectionHeuristicCompat from '../../../androidx/core/text/TextDirectionHeuristicCompat';
import Builder from '../../../androidx/core/text/BidiFormatter/Builder';
import Locale from '../../../java/util/Locale';
import Class from '../../../java/lang/Class';
export default class BidiFormatter {
    public static class: Class<BidiFormatter>;
    public static DEFAULT_LTR_INSTANCE: BidiFormatter;
    public static DEFAULT_TEXT_DIRECTION_HEURISTIC: TextDirectionHeuristicCompat;
    public static DEFAULT_RTL_INSTANCE: BidiFormatter;
    static Builder: typeof Builder;
    public constructor(param0: boolean, param1: number, param2: TextDirectionHeuristicCompat);
    public unicodeWrap(param0: string, param1: TextDirectionHeuristicCompat): string;
    public unicodeWrap(param0: CharSequence, param1: TextDirectionHeuristicCompat): CharSequence;
    public unicodeWrap(param0: CharSequence, param1: boolean): CharSequence;
    public unicodeWrap(param0: CharSequence): CharSequence;
    public isRtl(param0: CharSequence): boolean;
    public isRtl(param0: string): boolean;
    public unicodeWrap(param0: string): string;
    public unicodeWrap(param0: CharSequence, param1: TextDirectionHeuristicCompat, param2: boolean): CharSequence;
    public isRtlContext(): boolean;
    public unicodeWrap(param0: string, param1: boolean): string;
    public unicodeWrap(param0: string, param1: TextDirectionHeuristicCompat, param2: boolean): string;
    public getStereoReset(): boolean;
    public static getInstance(param0: Locale): BidiFormatter;
    public static getInstance(): BidiFormatter;
    public static getInstance(param0: boolean): BidiFormatter;
    public static isRtlLocale(param0: Locale): boolean;
}
