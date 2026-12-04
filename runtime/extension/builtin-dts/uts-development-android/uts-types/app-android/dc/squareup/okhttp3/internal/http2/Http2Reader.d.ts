import BufferedSource from '../../../../../dc/squareup/okio/BufferedSource';
import Logger from '../../../../../java/util/logging/Logger';
import Handler from '../../../../../dc/squareup/okhttp3/internal/http2/Http2Reader/Handler';
import Reader from '../../../../../dc/squareup/okhttp3/internal/http2/Hpack/Reader';
import List from '../../../../../java/util/List';
import ContinuationSource from '../../../../../dc/squareup/okhttp3/internal/http2/Http2Reader/ContinuationSource';
import Closeable from '../../../../../java/io/Closeable';
import Class from '../../../../../java/lang/Class';
export default class Http2Reader implements Closeable {
    public static class: Class<Http2Reader>;
    public hpackReader: Reader;
    public static logger: Logger;
    public constructor(param0: BufferedSource, param1: boolean);
    public nextFrame(param0: boolean, param1: Handler): boolean;
    public readConnectionPreface(param0: Handler): void;
    public close(): void;
    public static readMedium(param0: BufferedSource): number;
    public static lengthWithoutPadding(param0: number, param1: number, param2: number): number;
}
