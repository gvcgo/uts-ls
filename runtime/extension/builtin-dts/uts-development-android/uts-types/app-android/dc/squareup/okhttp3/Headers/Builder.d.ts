import List from '../../../../java/util/List';
import Date from '../../../../java/util/Date';
import Headers from '../../../../dc/squareup/okhttp3/Headers';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public namesAndValues: List<any>;
    public constructor();
    public add(param0: string): Builder;
    public add(param0: string, param1: Date): Builder;
    public get(param0: string): string;
    public set(param0: string, param1: string): Builder;
    public add(param0: string, param1: string): Builder;
    public addAll(param0: Headers): Builder;
    public addUnsafeNonAscii(param0: string, param1: string): Builder;
    public set(param0: string, param1: Date): Builder;
    public addLenient(param0: string, param1: string): Builder;
    public removeAll(param0: string): Builder;
    public addLenient(param0: string): Builder;
    public build(): Headers;
}
