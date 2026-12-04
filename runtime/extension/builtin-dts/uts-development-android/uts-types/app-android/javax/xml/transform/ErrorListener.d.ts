import TransformerException from '../../../javax/xml/transform/TransformerException';
import Class from '../../../java/lang/Class';
export default interface ErrorListener {
    error(param0: TransformerException): void;
    fatalError(param0: TransformerException): void;
    warning(param0: TransformerException): void;
}
