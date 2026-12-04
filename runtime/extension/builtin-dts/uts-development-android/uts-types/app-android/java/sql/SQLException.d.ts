import Throwable from '../../java/lang/Throwable';
import Iterator from '../../java/util/Iterator';
import Class from '../../java/lang/Class';
import Exception from '../../java/lang/Exception';
import Iterable from '../../java/lang/Iterable';
export default class SQLException extends Exception implements Iterable {
    public static class: Class<SQLException>;
    public constructor(param0: string, param1: string, param2: Throwable);
    public constructor(param0: string, param1: string, param2: number);
    public constructor(param0: string, param1: Throwable);
    public constructor();
    public constructor(param0: string, param1: string, param2: number, param3: Throwable);
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: string);
    public getNextException(): SQLException;
    public iterator(): Iterator<any>;
    public getSQLState(): string;
    public setNextException(param0: SQLException): void;
    public getErrorCode(): number;
}
