import Class from '../../../../java/lang/Class';
import Reader from '../../../../java/io/Reader';
import Source from '../../../../javax/xml/transform/Source';
import File from '../../../../java/io/File';
import InputStream from '../../../../java/io/InputStream';
export default class StreamSource implements Source {
    public static class: Class<StreamSource>;
    public static FEATURE: string;
    public constructor(param0: File);
    public constructor(param0: InputStream, param1: string);
    public constructor(param0: Reader, param1: string);
    public constructor(param0: Reader);
    public constructor();
    public constructor(param0: InputStream);
    public constructor(param0: string);
    public setReader(param0: Reader): void;
    public getReader(): Reader;
    public getInputStream(): InputStream;
    public getPublicId(): string;
    public setPublicId(param0: string): void;
    public setSystemId(param0: File): void;
    public setInputStream(param0: InputStream): void;
    public getSystemId(): string;
    public setSystemId(param0: string): void;
}
