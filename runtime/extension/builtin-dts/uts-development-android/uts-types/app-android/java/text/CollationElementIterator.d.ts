import CharacterIterator from '../../java/text/CharacterIterator';
import Class from '../../java/lang/Class';
export default class CollationElementIterator {
    public static class: Class<CollationElementIterator>;
    public static NULLORDER: number;
    public constructor();
    public setText(param0: CharacterIterator): void;
    public previous(): number;
    public getMaxExpansion(param0: number): number;
    public setOffset(param0: number): void;
    public getOffset(): number;
    public reset(): void;
    public next(): number;
    public setText(param0: string): void;
    public static tertiaryOrder(param0: number): number;
    public static secondaryOrder(param0: number): number;
    public static primaryOrder(param0: number): number;
}
