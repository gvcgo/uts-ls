import UnicodeMatcher from '../../../android/icu/text/UnicodeMatcher';
import ParsePosition from '../../../java/text/ParsePosition';
import Class from '../../../java/lang/Class';
export default interface SymbolTable {
    static SYMBOL_REF: string;
    parseReference(param0: string, param1: ParsePosition, param2: number): string;
    lookupMatcher(param0: number): UnicodeMatcher;
    lookup(param0: string): string[];
}
