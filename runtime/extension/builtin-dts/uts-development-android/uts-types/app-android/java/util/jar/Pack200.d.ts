import Unpacker from '../../../java/util/jar/Pack200/Unpacker';
import Packer from '../../../java/util/jar/Pack200/Packer';
import Class from '../../../java/lang/Class';
export default class Pack200 {
    public static class: Class<Pack200>;
    static Unpacker: typeof Unpacker;
    static Packer: typeof Packer;
    public static newPacker(): Packer;
    public static newUnpacker(): Unpacker;
}
