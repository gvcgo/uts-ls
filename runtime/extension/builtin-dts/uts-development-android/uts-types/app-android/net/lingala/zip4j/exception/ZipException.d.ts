import Throwable from '../../../../java/lang/Throwable';
import Class from '../../../../java/lang/Class';
import IOException from '../../../../java/io/IOException';
import Exception from '../../../../java/lang/Exception';
import { Type } from '../../../../net/lingala/zip4j/exception/ZipException/Type';
export default class ZipException extends IOException {
    public static class: Class<ZipException>;
    static Type: typeof Type;
    public constructor(param0: Exception);
    public constructor(param0: string, param1: Exception);
    public constructor(param0: string);
    public constructor(param0: string, param1: Type);
    public constructor(param0: string, param1: Throwable, param2: Type);
    public getType(): Type;
}
