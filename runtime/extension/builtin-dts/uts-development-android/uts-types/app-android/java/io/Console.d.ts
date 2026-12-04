import PrintWriter from '../../java/io/PrintWriter';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Reader from '../../java/io/Reader';
import Flushable from '../../java/io/Flushable';
export default class Console implements Flushable {
    public static class: Class<Console>;
    public format(param0: string, param1: Object[]): Console;
    public reader(): Reader;
    public flush(): void;
    public printf(param0: string, param1: Object[]): Console;
    public readPassword(param0: string, param1: Object[]): string[];
    public readLine(): string;
    public readPassword(): string[];
    public readLine(param0: string, param1: Object[]): string;
    public writer(): PrintWriter;
}
