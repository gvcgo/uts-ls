import URLStreamHandler from '../../java/net/URLStreamHandler';
import Class from '../../java/lang/Class';
export default interface URLStreamHandlerFactory {
    createURLStreamHandler(param0: string): URLStreamHandler;
}
