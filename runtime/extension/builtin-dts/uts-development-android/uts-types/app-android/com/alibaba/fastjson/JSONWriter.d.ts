import SerializeWriter from '../../../com/alibaba/fastjson/serializer/SerializeWriter';
import { SerializerFeature } from '../../../com/alibaba/fastjson/serializer/SerializerFeature';
import JSONSerializer from '../../../com/alibaba/fastjson/serializer/JSONSerializer';
import Closeable from '../../../java/io/Closeable';
import Writer from '../../../java/io/Writer';
import JSONStreamContext from '../../../com/alibaba/fastjson/JSONStreamContext';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Flushable from '../../../java/io/Flushable';
export default class JSONWriter implements Closeable, Flushable {
    public static class: Class<JSONWriter>;
    public constructor(param0: Writer);
    public startArray(): void;
    public startObject(): void;
    public flush(): void;
    public writeEndObject(): void;
    public writeEndArray(): void;
    public writeKey(param0: string): void;
    public writeStartObject(): void;
    public close(): void;
    public config(param0: SerializerFeature, param1: boolean): void;
    public writeObject(param0: string): void;
    public endObject(): void;
    public writeValue(param0: Object): void;
    public writeStartArray(): void;
    public endArray(): void;
    public writeObject(param0: Object): void;
}
