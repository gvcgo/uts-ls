import Class from '../../../java/lang/Class';
import Element from '../../../android/icu/util/ValueIterator/Element';
export default interface ValueIterator {
    static Element: typeof Element;
    reset(): void;
    next(param0: Element): boolean;
    setRange(param0: number, param1: number): void;
}
