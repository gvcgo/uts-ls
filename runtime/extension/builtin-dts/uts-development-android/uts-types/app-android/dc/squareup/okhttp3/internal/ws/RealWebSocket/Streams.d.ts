import Closeable from '../../../../../../java/io/Closeable';
import BufferedSource from '../../../../../../dc/squareup/okio/BufferedSource';
import Class from '../../../../../../java/lang/Class';
import BufferedSink from '../../../../../../dc/squareup/okio/BufferedSink';
export default class Streams implements Closeable {
    public static class: Class<Streams>;
    public sink: BufferedSink;
    public source: BufferedSource;
    public client: boolean;
    public constructor(param0: boolean, param1: BufferedSource, param2: BufferedSink);
}
