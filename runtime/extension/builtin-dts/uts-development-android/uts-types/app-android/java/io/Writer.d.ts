import CharSequence from '../../java/lang/CharSequence';
import Appendable from '../../java/lang/Appendable';
import Closeable from '../../java/io/Closeable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Flushable from '../../java/io/Flushable';
export default class Writer implements Appendable, Closeable, Flushable {
    public static class: Class<Writer>;
    protected lock: Object;
    protected constructor(param0: Object);
    protected constructor();
    public flush(): void;
    public close(): void;
    public write(param0: number): void;
    public write(param0: string[], param1: number, param2: number): void;
    public append(param0: CharSequence, param1: number, param2: number): Appendable;
    public write(param0: string): void;
    public append(param0: CharSequence): Appendable;
    public append(param0: CharSequence, param1: number, param2: number): Writer;
    public write(param0: string[]): void;
    public write(param0: string, param1: number, param2: number): void;
    public append(param0: string): Writer;
    public append(param0: CharSequence): Writer;
    public append(param0: string): Appendable;
}
