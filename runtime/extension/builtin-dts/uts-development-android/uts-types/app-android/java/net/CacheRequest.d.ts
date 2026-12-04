import OutputStream from '../../java/io/OutputStream';
import Class from '../../java/lang/Class';
export default class CacheRequest {
    public static class: Class<CacheRequest>;
    public constructor();
    public getBody(): OutputStream;
    public abort(): void;
}
