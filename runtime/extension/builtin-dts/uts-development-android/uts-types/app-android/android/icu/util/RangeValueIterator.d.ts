import Class from '../../../java/lang/Class';
import Element from '../../../android/icu/util/RangeValueIterator/Element';
export default interface RangeValueIterator {
    static Element: typeof Element;
    next(param0: Element): boolean;
    reset(): void;
}
