import Class from '../../../../java/lang/Class';
export default class Iterator {
    public static class: Class<Iterator>;
    public oldLength(): number;
    public toString(): string;
    public newLength(): number;
    public hasChange(): boolean;
    public findDestinationIndex(param0: number): boolean;
    public replacementIndex(): number;
    public next(): boolean;
    public findSourceIndex(param0: number): boolean;
    public destinationIndexFromSourceIndex(param0: number): number;
    public sourceIndex(): number;
    public sourceIndexFromDestinationIndex(param0: number): number;
    public destinationIndex(): number;
}
