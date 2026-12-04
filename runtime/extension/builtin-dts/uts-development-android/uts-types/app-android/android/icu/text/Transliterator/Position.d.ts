import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class Position {
    public static class: Class<Position>;
    public limit: number;
    public contextStart: number;
    public contextLimit: number;
    public start: number;
    public constructor(param0: number, param1: number, param2: number, param3: number);
    public constructor(param0: Position);
    public constructor(param0: number, param1: number, param2: number);
    public constructor();
    public toString(): string;
    public equals(param0: Object): boolean;
    public set(param0: Position): void;
    public validate(param0: number): void;
    public hashCode(): number;
}
