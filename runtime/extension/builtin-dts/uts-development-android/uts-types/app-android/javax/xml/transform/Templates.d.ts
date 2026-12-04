import Transformer from '../../../javax/xml/transform/Transformer';
import Properties from '../../../java/util/Properties';
import Class from '../../../java/lang/Class';
export default interface Templates {
    newTransformer(): Transformer;
    getOutputProperties(): Properties;
}
