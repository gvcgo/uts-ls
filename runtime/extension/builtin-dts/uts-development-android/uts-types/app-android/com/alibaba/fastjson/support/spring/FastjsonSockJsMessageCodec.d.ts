import Class from '../../../../../java/lang/Class';
import InputStream from '../../../../../java/io/InputStream';
export default class FastjsonSockJsMessageCodec extends org.springframework.web.socket.sockjs.frame.AbstractSockJsMessageCodec {
    public static class: Class<FastjsonSockJsMessageCodec>;
    public constructor();
    public decodeInputStream(param0: InputStream): string[];
    protected applyJsonQuoting(param0: string): string[];
    public decode(param0: string): string[];
}
