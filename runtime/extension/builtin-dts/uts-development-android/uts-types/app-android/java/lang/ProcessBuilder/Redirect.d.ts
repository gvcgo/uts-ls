import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import File from '../../../java/io/File';
import { Type } from '../../../java/lang/ProcessBuilder/Redirect/Type';
export default class Redirect {
    public static class: Class<Redirect>;
    public static INHERIT: Redirect;
    public static PIPE: Redirect;
    static Type: typeof Type;
    public equals(param0: Object): boolean;
    public file(): File;
    public type(): Type;
    public hashCode(): number;
    public static to(param0: File): Redirect;
    public static from(param0: File): Redirect;
    public static appendTo(param0: File): Redirect;
}
