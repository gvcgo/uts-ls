import JSONException from '../../org/json/JSONException';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class JSONTokener {
    public static class: Class<JSONTokener>;
    public constructor(param0: string);
    public next(param0: number): string;
    public toString(): string;
    public more(): boolean;
    public skipPast(param0: string): void;
    public nextTo(param0: string): string;
    public nextTo(param0: string): string;
    public next(param0: string): string;
    public syntaxError(param0: string): JSONException;
    public nextValue(): Object;
    public skipTo(param0: string): string;
    public nextClean(): string;
    public back(): void;
    public nextString(param0: string): string;
    public next(): string;
    public static dehexchar(param0: string): number;
}
