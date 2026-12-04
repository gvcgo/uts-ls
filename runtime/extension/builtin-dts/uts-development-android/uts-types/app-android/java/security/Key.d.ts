import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default interface Key extends Serializable {
    static serialVersionUID: number;
    getEncoded(): number[];
    getFormat(): string;
    getAlgorithm(): string;
}
