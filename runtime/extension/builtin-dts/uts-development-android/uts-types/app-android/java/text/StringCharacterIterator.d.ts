import CharacterIterator from '../../java/text/CharacterIterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class StringCharacterIterator implements CharacterIterator {
    public static class: Class<StringCharacterIterator>;
    public constructor(param0: string, param1: number);
    public constructor(param0: string);
    public constructor(param0: string, param1: number, param2: number, param3: number);
    public equals(param0: Object): boolean;
    public current(): string;
    public getIndex(): number;
    public setIndex(param0: number): string;
    public getEndIndex(): number;
    public clone(): Object;
    public previous(): string;
    public getBeginIndex(): number;
    public last(): string;
    public next(): string;
    public first(): string;
    public setText(param0: string): void;
    public hashCode(): number;
}
