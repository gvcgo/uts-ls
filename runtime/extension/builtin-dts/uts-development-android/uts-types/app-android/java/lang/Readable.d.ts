import CharBuffer from '../../java/nio/CharBuffer';
import Class from '../../java/lang/Class';
export default interface Readable {
    read(param0: CharBuffer): number;
}
