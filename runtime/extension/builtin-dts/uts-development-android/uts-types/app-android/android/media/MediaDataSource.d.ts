import Closeable from '../../java/io/Closeable';
import Class from '../../java/lang/Class';
export default class MediaDataSource implements Closeable {
    public static class: Class<MediaDataSource>;
    public constructor();
    public getSize(): number;
    public readAt(param0: number, param1: number[], param2: number, param3: number): number;
}
