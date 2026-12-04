import FastJsonConfig from '../../../../../com/alibaba/fastjson/support/config/FastJsonConfig';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class FastJsonRedisSerializer<T> implements org.springframework.data.redis.serializer.RedisSerializer {
    public static class: Class<FastJsonRedisSerializer<any>>;
    public constructor(param0: Class<any>);
    public deserialize(param0: number[]): Object;
    public serialize(param0: Object): number[];
    public setFastJsonConfig(param0: FastJsonConfig): void;
    public getFastJsonConfig(): FastJsonConfig;
}
