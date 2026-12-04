import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Compiler {
    public static class: Class<Compiler>;
    public static command(param0: Object): Object;
    public static disable(): void;
    public static compileClasses(param0: string): boolean;
    public static compileClass(param0: Class<any>): boolean;
    public static enable(): void;
}
