import BreakIterator from '../../../android/icu/text/BreakIterator';
import CharacterIterator from '../../../java/text/CharacterIterator';
import Locale from '../../../java/util/Locale';
import RuleBasedCollator from '../../../android/icu/text/RuleBasedCollator';
import Class from '../../../java/lang/Class';
import SearchIterator from '../../../android/icu/text/SearchIterator';
import ULocale from '../../../android/icu/util/ULocale';
export default class StringSearch extends SearchIterator {
    public static class: Class<StringSearch>;
    public constructor(param0: string, param1: CharacterIterator, param2: RuleBasedCollator, param3: BreakIterator);
    public constructor(param0: string, param1: CharacterIterator, param2: ULocale);
    public constructor(param0: string, param1: CharacterIterator, param2: Locale);
    public constructor(param0: string, param1: CharacterIterator, param2: RuleBasedCollator);
    public constructor(param0: string, param1: string);
    public getPattern(): string;
    public setIndex(param0: number): void;
    public setCollator(param0: RuleBasedCollator): void;
    public isCanonical(): boolean;
    public getCollator(): RuleBasedCollator;
    public setPattern(param0: string): void;
    protected handlePrevious(param0: number): number;
    public getIndex(): number;
    public setTarget(param0: CharacterIterator): void;
    public reset(): void;
    public setCanonical(param0: boolean): void;
    protected handleNext(param0: number): number;
}
