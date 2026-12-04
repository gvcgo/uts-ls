import OutputStream from '../../../java/io/OutputStream';
import Class from '../../../java/lang/Class';
export default interface Extension {
    getId(): string;
    encode(param0: OutputStream): void;
    isCritical(): boolean;
    getValue(): number[];
}
