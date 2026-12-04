import { SerializerFeature } from '../../../../com/alibaba/fastjson/serializer/SerializerFeature';
import Annotation from '../../../../java/lang/annotation/Annotation';
import Class from '../../../../java/lang/Class';
import { Feature } from '../../../../com/alibaba/fastjson/parser/Feature';
export default interface JSONField extends Annotation {
    serializeUsing(): Class<any>;
    alternateNames(): string[];
    ordinal(): number;
    deserialize(): boolean;
    serialzeFeatures(): SerializerFeature[];
    name(): string;
    parseFeatures(): Feature[];
    label(): string;
    format(): string;
    defaultValue(): string;
    unwrapped(): boolean;
    jsonDirect(): boolean;
    serialize(): boolean;
    deserializeUsing(): Class<any>;
}
