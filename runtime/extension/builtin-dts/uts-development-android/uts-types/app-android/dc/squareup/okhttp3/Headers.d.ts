import Date from '../../../java/util/Date';
import Set from '../../../java/util/Set';
import List from '../../../java/util/List';
import Map from '../../../java/util/Map';
import Builder from '../../../dc/squareup/okhttp3/Headers/Builder';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Headers {
    public static class: Class<Headers>;
    static Builder: typeof Builder;
    public constructor(param0: Builder);
    public toMultimap(): Map<any, any>;
    public toString(): string;
    public equals(param0: Object): boolean;
    public value(param0: number): string;
    public newBuilder(): Builder;
    public byteCount(): number;
    public getDate(param0: string): Date;
    public names(): Set<any>;
    public get(param0: string): string;
    public name(param0: number): string;
    public values(param0: string): List<any>;
    public size(): number;
    public hashCode(): number;
    public static checkValue(param0: string, param1: string): void;
    public static of(param0: Map<any, any>): Headers;
    public static checkName(param0: string): void;
    public static of(param0: string[]): Headers;
}
