import AttributedCharacterIterator from '../../java/text/AttributedCharacterIterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Bidi {
    public static class: Class<Bidi>;
    public static DIRECTION_DEFAULT_LEFT_TO_RIGHT: number;
    public static DIRECTION_DEFAULT_RIGHT_TO_LEFT: number;
    public static DIRECTION_LEFT_TO_RIGHT: number;
    public static DIRECTION_RIGHT_TO_LEFT: number;
    public constructor(param0: string[], param1: number, param2: number[], param3: number, param4: number, param5: number);
    public constructor(param0: string, param1: number);
    public constructor(param0: AttributedCharacterIterator);
    public getLevelAt(param0: number): number;
    public toString(): string;
    public getRunCount(): number;
    public baseIsLeftToRight(): boolean;
    public isMixed(): boolean;
    public getRunLevel(param0: number): number;
    public getBaseLevel(): number;
    public createLineBidi(param0: number, param1: number): Bidi;
    public isRightToLeft(): boolean;
    public getRunLimit(param0: number): number;
    public getRunStart(param0: number): number;
    public getLength(): number;
    public isLeftToRight(): boolean;
    public static requiresBidi(param0: string[], param1: number, param2: number): boolean;
    public static reorderVisually(param0: number[], param1: number, param2: Object[], param3: number, param4: number): void;
}
