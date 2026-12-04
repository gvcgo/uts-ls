import Class from '../../../java/lang/Class';
import URI from '../../../java/net/URI';
import Path from '../../../java/nio/file/Path';
export default class Paths {
    public static class: Class<Paths>;
    public static get(param0: URI): Path;
    public static get(param0: string, param1: string[]): Path;
}
