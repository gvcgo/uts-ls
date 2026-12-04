import CharSequence from '../../java/lang/CharSequence';
import Appendable from '../../java/lang/Appendable';
import StringBuffer from '../../java/lang/StringBuffer';
import Writer from '../../java/io/Writer';
import Class from '../../java/lang/Class';
export default class StringWriter extends Writer {
    public static class: Class<StringWriter>;
    public constructor(param0: number);
    public constructor();
    public append(param0: CharSequence, param1: number, param2: number): StringWriter;
    public toString(): string;
    public flush(): void;
    public close(): void;
    public append(param0: CharSequence, param1: number, param2: number): Appendable;
    public write(param0: number): void;
    public write(param0: string[], param1: number, param2: number): void;
    public append(param0: string): StringWriter;
    public write(param0: string): void;
    public append(param0: CharSequence): Appendable;
    public append(param0: CharSequence, param1: number, param2: number): Writer;
    public append(param0: CharSequence): StringWriter;
    public append(param0: string): Writer;
    public write(param0: string[]): void;
    public write(param0: string, param1: number, param2: number): void;
    public append(param0: CharSequence): Writer;
    public getBuffer(): StringBuffer;
    public append(param0: string): Appendable;
}
