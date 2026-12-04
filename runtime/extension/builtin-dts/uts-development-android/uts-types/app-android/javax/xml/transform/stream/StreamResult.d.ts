import OutputStream from '../../../../java/io/OutputStream';
import Writer from '../../../../java/io/Writer';
import Class from '../../../../java/lang/Class';
import Result from '../../../../javax/xml/transform/Result';
import File from '../../../../java/io/File';
export default class StreamResult implements Result {
    public static class: Class<StreamResult>;
    public static FEATURE: string;
    public constructor(param0: File);
    public constructor(param0: OutputStream);
    public constructor(param0: Writer);
    public constructor();
    public constructor(param0: string);
    public getWriter(): Writer;
    public setWriter(param0: Writer): void;
    public setOutputStream(param0: OutputStream): void;
    public setSystemId(param0: File): void;
    public getSystemId(): string;
    public getOutputStream(): OutputStream;
    public setSystemId(param0: string): void;
}
