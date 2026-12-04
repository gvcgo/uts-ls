import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import ParserConfig from '../../../../../com/alibaba/fastjson/parser/ParserConfig';
export default class GenericFastJsonRedisSerializer implements org.springframework.data.redis.serializer.RedisSerializer {
    public static class: Class<GenericFastJsonRedisSerializer>;
    public constructor();
    public deserialize(param0: number[]): Object;
    public serialize(param0: Object): number[];
}
