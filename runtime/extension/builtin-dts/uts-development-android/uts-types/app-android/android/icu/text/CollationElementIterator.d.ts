import CharacterIterator from '../../../java/text/CharacterIterator';
import UCharacterIterator from '../../../android/icu/text/UCharacterIterator';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class CollationElementIterator {
    public static class: Class<CollationElementIterator>;
    public static NULLORDER: number;
    public static IGNORABLE: number;
    public constructor();
    public equals(param0: Object): boolean;
    public setText(param0: CharacterIterator): void;
    public previous(): number;
    public getMaxExpansion(param0: number): number;
    public setOffset(param0: number): void;
    public getOffset(): number;
    public setText(param0: UCharacterIterator): void;
    public reset(): void;
    public next(): number;
    public setText(param0: string): void;
    public hashCode(): number;
    public static secondaryOrder(param0: number): number;
    public static tertiaryOrder(param0: number): number;
    public static primaryOrder(param0: number): number;
}
